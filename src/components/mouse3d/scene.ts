import * as THREE from "three";
import { OrbitControls } from "three/examples/jsm/controls/OrbitControls.js";
import { RoomEnvironment } from "three/examples/jsm/environments/RoomEnvironment.js";
import { buildMouse, VIEWS, type Style } from "./build";

export type SceneOptions = {
  style: Style;
  hand: boolean;
  pad?: boolean;
  distance?: number;
  view: string;
  interactive: boolean;
  autoRotate: boolean;
  reduced: boolean;
  bg?: number | null; // null = transparent
  preserve?: boolean;
};

export type Scene3D = {
  setView(name: string): void;
  setHand(on: boolean): void;
  setAutoRotate(on: boolean): void;
  setVisible(on: boolean): void;
  resize(): void;
  renderOnce(): void;
  dispose(): void;
};

const TARGET = new THREE.Vector3(0, 2.4, 0.5);

export function createScene(canvas: HTMLCanvasElement, o: SceneOptions): Scene3D {
  const renderer = new THREE.WebGLRenderer({ canvas, antialias: true, alpha: o.bg == null, preserveDrawingBuffer: !!o.preserve });
  renderer.setPixelRatio(Math.min(window.devicePixelRatio || 1, 2));
  renderer.shadowMap.enabled = (o.style === "realistic" || o.style === "clay");
  renderer.shadowMap.type = THREE.PCFSoftShadowMap;
  renderer.toneMapping = (o.style === "realistic" || o.style === "clay") ? THREE.ACESFilmicToneMapping : THREE.NoToneMapping;
  renderer.toneMappingExposure = 0.85;
  renderer.setClearColor(o.bg ?? 0x000000, o.bg == null ? 0 : 1);

  const scene = new THREE.Scene();
  let pmrem: THREE.PMREMGenerator | null = null;
  if ((o.style === "realistic" || o.style === "clay")) {
    pmrem = new THREE.PMREMGenerator(renderer);
    scene.environment = pmrem.fromScene(new RoomEnvironment(), 0.04).texture;
    scene.environmentIntensity = 0.3;
  }
  const hemi = new THREE.HemisphereLight(0xfff1e0, 0x3a2a22, (o.style === "realistic" || o.style === "clay") ? 0.3 : 1.0);
  scene.add(hemi);
  const sun = new THREE.DirectionalLight(0xfff0dd, (o.style === "realistic" || o.style === "clay") ? 1.7 : 1.8);
  sun.position.set(-14, 30, -16);
  sun.castShadow = (o.style === "realistic" || o.style === "clay");
  sun.shadow.mapSize.set(2048, 2048);
  const c = sun.shadow.camera;
  c.left = -26; c.right = 26; c.top = 24; c.bottom = -24; c.near = 5; c.far = 90;
  sun.shadow.radius = 5;
  sun.shadow.bias = -0.0004;
  sun.shadow.normalBias = 0.04;
  scene.add(sun);
  const rim = new THREE.DirectionalLight(0xbcd0ff, 0.7);
  rim.position.set(18, 10, 20);
  scene.add(rim);

  const camera = new THREE.PerspectiveCamera(32, 1, 1, 300);
  const v0 = VIEWS[o.view] ?? VIEWS.angle;
  camera.position.copy(TARGET).add(new THREE.Vector3(...v0).sub(TARGET).multiplyScalar(o.distance ?? 1));
  camera.lookAt(TARGET);

  let model = buildMouse(o.style, o.hand, o.pad !== false);
  scene.add(model.root);

  const controls = new OrbitControls(camera, canvas);
  controls.target.copy(TARGET);
  controls.enableDamping = true;
  controls.enablePan = false;
  controls.enableZoom = false; // so the page can still scroll over the model
  controls.minPolarAngle = 0.02;
  controls.maxPolarAngle = Math.PI / 2 - 0.03;
  controls.autoRotate = o.autoRotate && !o.reduced;
  controls.autoRotateSpeed = 1.1;
  controls.enabled = o.interactive;
  controls.update();
  if (o.interactive) {
    canvas.style.touchAction = "pan-y";
    canvas.tabIndex = 0;
    controls.listenToKeyEvents(canvas);
    controls.keyPanSpeed = 0;
    controls.keys = { LEFT: "ArrowLeft", UP: "ArrowUp", RIGHT: "ArrowRight", BOTTOM: "ArrowDown" };
  }

  let anim: { from: THREE.Vector3; to: THREE.Vector3; t0: number } | null = null;
  let running = false;
  let raf = 0;
  let visible = true;

  const resize = () => {
    const w = canvas.clientWidth || 1;
    const h = canvas.clientHeight || 1;
    renderer.setSize(w, h, false);
    camera.aspect = w / h;
    // keep the model in frame on tall screens
    camera.fov = w / h < 0.9 ? 44 : 32;
    camera.updateProjectionMatrix();
  };
  resize();

  const frame = (now: number) => {
    raf = 0;
    if (anim) {
      const t = Math.min(1, (now - anim.t0) / 800);
      const e = t * t * (3 - 2 * t);
      const len = anim.from.length() * (1 - e) + anim.to.length() * e;
      const dir = new THREE.Vector3().lerpVectors(anim.from.clone().normalize(), anim.to.clone().normalize(), e).normalize();
      camera.position.copy(TARGET).add(dir.multiplyScalar(len));
      if (t >= 1) anim = null;
    }
    controls.update();
    const wheel = model.wheel;
    if (wheel && !o.reduced) wheel.rotation.x += 0.012;
    renderer.render(scene, camera);
    if (running && visible) raf = requestAnimationFrame(frame);
  };
  const start = () => {
    running = true;
    if (!raf && visible) raf = requestAnimationFrame(frame);
  };
  start();

  return {
    setView(name) {
      const v = VIEWS[name];
      if (!v) return;
      controls.autoRotate = false;
      const to = new THREE.Vector3(...v).sub(TARGET);
      if (o.reduced) {
        camera.position.copy(TARGET).add(to);
        controls.update();
        start();
        return;
      }
      anim = { from: camera.position.clone().sub(TARGET), to, t0: performance.now() };
      start();
    },
    setHand(on) {
      scene.remove(model.root);
      model.root.traverse((n) => {
        const m = n as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
      });
      model = buildMouse(o.style, on, o.pad !== false);
      scene.add(model.root);
      start();
    },
    setAutoRotate(on) {
      controls.autoRotate = on && !o.reduced;
    },
    setVisible(on) {
      visible = on;
      if (on) start();
    },
    resize() {
      resize();
      start();
    },
    renderOnce() {
      controls.update();
      renderer.render(scene, camera);
    },
    dispose() {
      running = false;
      cancelAnimationFrame(raf);
      controls.dispose();
      scene.traverse((n) => {
        const m = n as THREE.Mesh;
        if (m.geometry) m.geometry.dispose();
        const mat = m.material as THREE.Material | THREE.Material[] | undefined;
        if (mat) (Array.isArray(mat) ? mat : [mat]).forEach((x) => x.dispose());
      });
      pmrem?.dispose();
      renderer.dispose();
    },
  };
}
