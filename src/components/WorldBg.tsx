"use client";

import { useEffect, useRef } from "react";
import { watchZone } from "./zone";

/**
 * Background for the crew and the footer: a little ship flies from world to
 * world. Each world is a planet with its own tiny loop playing on it: a
 * football pitch, a fighting arena, an anime sunrise, an arcade, a tactical
 * desert. All figures are drawn here from simple shapes. Move the pointer and
 * the ship follows it. Static under reduced motion.
 */
type Ctx = CanvasRenderingContext2D;

const TAU = Math.PI * 2;

function runner(c: Ctx, x: number, y: number, s: number, ph: number, col: string, dir = 1) {
  c.strokeStyle = col;
  c.fillStyle = col;
  c.lineWidth = s * 0.16;
  c.lineCap = "round";
  const sw = Math.sin(ph) * s * 0.5;
  c.beginPath();
  c.arc(x, y - s * 1.7, s * 0.34, 0, TAU);
  c.fill();
  c.beginPath();
  c.moveTo(x, y - s * 1.35);
  c.lineTo(x, y - s * 0.6);
  c.moveTo(x, y - s * 1.2);
  c.lineTo(x + dir * s * 0.1 + sw * 0.8, y - s * 0.75);
  c.moveTo(x, y - s * 1.2);
  c.lineTo(x + dir * s * 0.1 - sw * 0.8, y - s * 0.75);
  c.moveTo(x, y - s * 0.6);
  c.lineTo(x + sw, y);
  c.moveTo(x, y - s * 0.6);
  c.lineTo(x - sw, y);
  c.stroke();
}

/** Triangle wave: x goes -1 to 1 and back at a steady speed, dir is the way it is heading. */
function shuttle(u: number) {
  const p = ((u % 2) + 2) % 2;
  return { x: p < 1 ? p * 2 - 1 : 3 - p * 2, dir: p < 1 ? 1 : -1 };
}

type World = {
  glow: string;
  draw: (c: Ctx, R: number, t: number) => void;
};

const WORLDS: World[] = [
  {
    // football pitch
    glow: "90,220,120",
    draw(c, R, t) {
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, "#2f9a4f");
      g.addColorStop(1, "#1c6b38");
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      for (let i = -4; i < 4; i++) {
        c.fillStyle = i % 2 ? "rgba(255,255,255,0.05)" : "rgba(0,0,0,0.05)";
        c.fillRect(i * R * 0.25, -R, R * 0.25, R * 2);
      }
      c.strokeStyle = "rgba(255,255,255,0.65)";
      c.lineWidth = R * 0.018;
      c.strokeRect(-R * 0.82, -R * 0.5, R * 1.64, R);
      c.beginPath();
      c.moveTo(0, -R * 0.5);
      c.lineTo(0, R * 0.5);
      c.stroke();
      c.beginPath();
      c.arc(0, 0, R * 0.2, 0, TAU);
      c.stroke();
      c.strokeRect(-R * 0.82, -R * 0.2, R * 0.16, R * 0.4);
      c.strokeRect(R * 0.66, -R * 0.2, R * 0.16, R * 0.4);
      // Six players in lanes, each running at a steady speed, legs tied to distance.
      for (let i = 0; i < 6; i++) {
        const m = shuttle(t * (0.09 + i * 0.012) + i * 0.37);
        const x = m.x * R * 0.7;
        const y = (i - 2.5) * R * 0.17 + R * 0.1;
        runner(c, x, y, R * 0.09, (x / (R * 0.05)) * m.dir, i % 2 ? "#ff6a3d" : "#7aa5ff", m.dir);
      }
      const bx = Math.sin(t * 1.2) * R * 0.6;
      const by = Math.cos(t * 0.9) * R * 0.2 - Math.abs(Math.sin(t * 5)) * R * 0.14;
      c.fillStyle = "#fff";
      c.beginPath();
      c.arc(bx, by, R * 0.04, 0, TAU);
      c.fill();
    },
  },
  {
    // fighting arena
    glow: "255,90,60",
    draw(c, R, t) {
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, "#3a1020");
      g.addColorStop(0.6, "#8a2a22");
      g.addColorStop(1, "#2a0c0c");
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      c.strokeStyle = "rgba(255,180,120,0.3)";
      c.lineWidth = 2;
      for (let i = 0; i < 6; i++) {
        c.beginPath();
        c.moveTo(-R + i * R * 0.4, R * 0.5);
        c.lineTo(-R * 0.7 + i * R * 0.35, R * 0.1 + Math.sin(i * 2) * R * 0.1);
        c.lineTo(-R * 0.6 + i * R * 0.32, -R * 0.1);
        c.stroke();
      }
      c.fillStyle = "#1a0707";
      c.fillRect(-R, R * 0.32, R * 2, R);
      const k = Math.sin(t * 7);
      const gap = R * (0.18 + 0.06 * Math.max(0, -k));
      for (const side of [-1, 1]) {
        const x = side * gap;
        const punch = side === 1 ? Math.max(0, k) : Math.max(0, -k);
        c.strokeStyle = side === 1 ? "#ffb04a" : "#7aa5ff";
        c.fillStyle = c.strokeStyle;
        c.lineWidth = R * 0.03;
        c.lineCap = "round";
        const y = R * 0.32;
        c.beginPath();
        c.arc(x, y - R * 0.3, R * 0.05, 0, TAU);
        c.fill();
        c.beginPath();
        c.moveTo(x, y - R * 0.25);
        c.lineTo(x, y - R * 0.1);
        c.moveTo(x, y - R * 0.1);
        c.lineTo(x - side * R * 0.05, y);
        c.moveTo(x, y - R * 0.1);
        c.lineTo(x + side * R * 0.05, y);
        c.moveTo(x, y - R * 0.22);
        c.lineTo(x - side * (R * 0.2 * punch - R * 0.04), y - R * (0.2 - 0.02 * punch));
        c.stroke();
      }
      const hit = Math.abs(k) > 0.93;
      if (hit) {
        c.strokeStyle = "#fff";
        c.lineWidth = R * 0.02;
        for (let i = 0; i < 8; i++) {
          const a = (i / 8) * TAU + t;
          c.beginPath();
          c.moveTo(Math.cos(a) * R * 0.05, R * 0.1 + Math.sin(a) * R * 0.05);
          c.lineTo(Math.cos(a) * R * 0.16, R * 0.1 + Math.sin(a) * R * 0.16);
          c.stroke();
        }
      }
      if (Math.sin(t * 1.7) > 0.92) {
        c.strokeStyle = "rgba(255,240,160,0.9)";
        c.lineWidth = 3;
        c.beginPath();
        let x = R * 0.3,
          y = -R;
        c.moveTo(x, y);
        for (let i = 0; i < 6; i++) {
          x += Math.sin(t * 90 + i * 7) * R * 0.1;
          y += R * 0.22;
          c.lineTo(x, y);
        }
        c.stroke();
      }
    },
  },
  {
    // anime sunrise
    glow: "255,150,190",
    draw(c, R, t) {
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, "#ff9ac8");
      g.addColorStop(0.55, "#ffb27a");
      g.addColorStop(1, "#5a2a6a");
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      c.save();
      c.translate(0, -R * 0.15);
      c.rotate(t * 0.15);
      c.fillStyle = "rgba(255,255,255,0.18)";
      for (let i = 0; i < 14; i++) {
        c.rotate(TAU / 14);
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(R * 1.6, -R * 0.07);
        c.lineTo(R * 1.6, R * 0.07);
        c.fill();
      }
      c.restore();
      c.fillStyle = "#fff4d0";
      c.beginPath();
      c.arc(0, -R * 0.15, R * 0.3, 0, TAU);
      c.fill();
      for (let i = 0; i < 14; i++) {
        const px = ((i * 53 + t * 40) % (R * 2.4)) - R * 1.2;
        const py = ((i * 97 + t * 30) % (R * 2.2)) - R * 1.1;
        c.fillStyle = "rgba(255,200,220,0.85)";
        c.beginPath();
        c.ellipse(px, py, R * 0.03, R * 0.018, t + i, 0, TAU);
        c.fill();
      }
      const by = Math.sin(t * 2) * R * 0.04;
      c.save();
      c.translate(0, R * 0.2 + by);
      const aura = 0.6 + 0.4 * Math.sin(t * 5);
      const ag = c.createRadialGradient(0, -R * 0.2, 0, 0, -R * 0.2, R * 0.45);
      ag.addColorStop(0, `rgba(255,240,120,${0.55 * aura})`);
      ag.addColorStop(1, "rgba(255,240,120,0)");
      c.fillStyle = ag;
      c.fillRect(-R * 0.5, -R * 0.7, R, R);
      c.fillStyle = "#1b1530";
      c.fillRect(-R * 0.1, -R * 0.12, R * 0.2, R * 0.3);
      c.fillStyle = "#f6d2b0";
      c.beginPath();
      c.arc(0, -R * 0.24, R * 0.09, 0, TAU);
      c.fill();
      c.fillStyle = "#ffe14a";
      for (let i = -3; i <= 3; i++) {
        c.beginPath();
        c.moveTo(i * R * 0.025 - R * 0.03, -R * 0.28);
        c.lineTo(i * R * 0.04, -R * (0.42 + 0.03 * Math.sin(t * 9 + i)));
        c.lineTo(i * R * 0.025 + R * 0.03, -R * 0.28);
        c.fill();
      }
      c.fillStyle = "#c8402e";
      c.beginPath();
      c.moveTo(-R * 0.08, -R * 0.1);
      c.quadraticCurveTo(-R * 0.3 - Math.sin(t * 4) * R * 0.05, R * 0.02, -R * 0.25, R * 0.18);
      c.lineTo(-R * 0.08, R * 0.1);
      c.fill();
      c.restore();
    },
  },
  {
    // arcade
    glow: "170,110,255",
    draw(c, R, t) {
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, "#150a33");
      g.addColorStop(1, "#33106a");
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      c.strokeStyle = "rgba(170,110,255,0.25)";
      c.lineWidth = 1;
      for (let i = -8; i <= 8; i++) {
        c.beginPath();
        c.moveTo(i * R * 0.15, -R);
        c.lineTo(i * R * 0.15, R);
        c.moveTo(-R, i * R * 0.15);
        c.lineTo(R, i * R * 0.15);
        c.stroke();
      }
      const shape = [
        "0110110",
        "1111111",
        "1011101",
        "0111110",
        "0100010",
      ];
      const cell = R * 0.022;
      const ox = Math.sin(t * 0.9) * R * 0.22;
      const oy = ((t * 6) % 6) * R * 0.01;
      const cols = ["#7ee0c0", "#ff6aa8", "#ffd24a"];
      for (let row = 0; row < 3; row++)
        for (let col = 0; col < 5; col++) {
          c.fillStyle = cols[row];
          const x0 = -R * 0.5 + col * R * 0.22 + ox;
          const y0 = -R * 0.55 + row * R * 0.18 + oy;
          shape.forEach((line, ry) =>
            [...line].forEach((v, rx) => {
              if (v === "1") c.fillRect(x0 + rx * cell, y0 + ry * cell, cell, cell);
            }),
          );
        }
      const px = Math.sin(t * 1.3) * R * 0.5;
      c.fillStyle = "#fff";
      c.fillRect(px - R * 0.07, R * 0.55, R * 0.14, R * 0.05);
      c.fillRect(px - R * 0.02, R * 0.5, R * 0.04, R * 0.05);
      for (let i = 0; i < 3; i++) {
        const u = (t * 1.2 + i / 3) % 1;
        const bx = Math.sin((t * 1.2 - u * 1.2 + 0) * 1.3) * R * 0.5;
        c.fillStyle = "#ffd24a";
        c.fillRect(bx - 2, R * 0.5 - u * R * 1.0, 4, R * 0.06);
      }
      c.fillStyle = "#7ee0c0";
      c.font = `700 ${R * 0.07}px ui-monospace, monospace`;
      c.textAlign = "left";
      c.fillText("SCORE " + String(Math.floor(t * 130) % 10000).padStart(4, "0"), -R * 0.8, -R * 0.78);
    },
  },
  {
    // tactical desert
    glow: "255,170,60",
    draw(c, R, t) {
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, "#1a2a3a");
      g.addColorStop(0.5, "#c0763a");
      g.addColorStop(1, "#4a2a18");
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      c.fillStyle = "#2a1a12";
      c.beginPath();
      c.moveTo(-R, R * 0.25);
      for (let i = 0; i <= 10; i++) c.lineTo(-R + i * R * 0.2, R * 0.2 + Math.sin(i * 1.3) * R * 0.06);
      c.lineTo(R, R);
      c.lineTo(-R, R);
      c.fill();
      for (let i = 0; i < 2; i++) {
        const x = ((t * 0.35 + i * 0.5) % 1) * R * 2.4 - R * 1.2;
        runner(c, x, R * 0.42, R * 0.11, x / (R * 0.06), "#0e0d0b");
        c.fillStyle = "#f4f1ea";
        c.beginPath();
        c.arc(x - R * 0.012, R * 0.42 - R * 0.19, R * 0.012, 0, TAU);
        c.arc(x + R * 0.012, R * 0.42 - R * 0.19, R * 0.012, 0, TAU);
        c.fill();
      }
      const cx = Math.sin(t * 0.8) * R * 0.5;
      const cy = Math.cos(t * 1.1) * R * 0.25;
      c.strokeStyle = "rgba(255,80,60,0.95)";
      c.lineWidth = 2;
      c.beginPath();
      c.arc(cx, cy, R * 0.1, 0, TAU);
      c.moveTo(cx - R * 0.17, cy);
      c.lineTo(cx + R * 0.17, cy);
      c.moveTo(cx, cy - R * 0.17);
      c.lineTo(cx, cy + R * 0.17);
      c.stroke();
      if (Math.sin(t * 6) > 0.7) {
        c.strokeStyle = "rgba(255,240,170,0.9)";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(-R, R * 0.4);
        c.lineTo(cx, cy);
        c.stroke();
      }
    },
  },

  {
    // ocean
    glow: "80,200,255",
    draw(c, R, t) {
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, "#ffb26a");
      g.addColorStop(0.4, "#ff7a8a");
      g.addColorStop(0.42, "#1e6fa8");
      g.addColorStop(1, "#0a2a55");
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      c.fillStyle = "#fff1c4";
      c.beginPath();
      c.arc(R * 0.3, -R * 0.2, R * 0.2, 0, TAU);
      c.fill();
      c.strokeStyle = "rgba(255,255,255,0.35)";
      c.lineWidth = R * 0.012;
      for (let row = 0; row < 7; row++) {
        c.beginPath();
        for (let i = 0; i <= 24; i++) {
          const x = -R + (i * R * 2) / 24;
          const y = -R * 0.12 + row * R * 0.17 + Math.sin(i * 0.9 + t * 2 + row) * R * 0.018;
          if (i) c.lineTo(x, y);
          else c.moveTo(x, y);
        }
        c.stroke();
      }
      const bx = Math.sin(t * 0.35) * R * 0.35;
      const by = R * 0.18 + Math.sin(t * 2) * R * 0.02;
      c.save();
      c.translate(bx, by);
      c.rotate(Math.sin(t * 2 + 0.6) * 0.06);
      c.fillStyle = "#6a3a22";
      c.beginPath();
      c.moveTo(-R * 0.2, 0);
      c.lineTo(R * 0.2, 0);
      c.lineTo(R * 0.14, R * 0.07);
      c.lineTo(-R * 0.14, R * 0.07);
      c.fill();
      c.fillStyle = "#f4f1ea";
      c.beginPath();
      c.moveTo(0, -R * 0.3);
      c.lineTo(R * 0.15, -R * 0.02);
      c.lineTo(0, -R * 0.02);
      c.fill();
      c.fillStyle = "#c8402e";
      c.fillRect(0, -R * 0.34, R * 0.07, R * 0.03);
      c.restore();
      for (let i = 0; i < 3; i++) {
        const u = (t * 0.2 + i / 3) % 1;
        const x = -R + u * R * 2;
        const y = -R * 0.6 + Math.sin(u * 9 + i) * R * 0.05;
        c.strokeStyle = "#2a1a30";
        c.lineWidth = 2;
        c.beginPath();
        c.moveTo(x - 7, y + Math.sin(t * 8 + i) * 3);
        c.lineTo(x, y);
        c.lineTo(x + 7, y + Math.sin(t * 8 + i) * 3);
        c.stroke();
      }
      const fj = (t * 0.5) % 1;
      if (fj < 0.5) {
        const fx = R * 0.5 - fj * R * 0.6;
        const fy = R * 0.45 - Math.sin(fj * 2 * Math.PI) * R * 0.2;
        c.fillStyle = "#ffd24a";
        c.beginPath();
        c.ellipse(fx, fy, R * 0.04, R * 0.02, -fj * 6, 0, TAU);
        c.fill();
      }
    },
  },
  {
    // neon city
    glow: "255,80,200",
    draw(c, R, t) {
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, "#120a2a");
      g.addColorStop(0.7, "#3a0f5a");
      g.addColorStop(1, "#0a0618");
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      const cols = ["#46d6ff", "#ff5ac8", "#ffd24a"];
      for (let i = 0; i < 9; i++) {
        const bw = R * 0.2;
        const bh = R * (0.35 + ((i * 37) % 10) / 14);
        const x = -R + i * bw * 0.95;
        c.fillStyle = "#0b0a1c";
        c.fillRect(x, R * 0.5 - bh, bw, bh + R);
        c.strokeStyle = cols[i % 3];
        c.lineWidth = 2;
        c.strokeRect(x, R * 0.5 - bh, bw, bh);
        for (let wy = 0; wy < 6; wy++)
          for (let wx = 0; wx < 3; wx++) {
            if (Math.sin(t * 1.5 + i * 3 + wy * 5 + wx * 7) > 0.1) {
              c.fillStyle = cols[(i + wy) % 3];
              c.fillRect(x + R * 0.03 + wx * R * 0.06, R * 0.5 - bh + R * 0.05 + wy * R * 0.1, R * 0.035, R * 0.05);
            }
          }
      }
      for (let k = 0; k < 3; k++) {
        const dir = k % 2 ? 1 : -1;
        const u = (t * (0.12 + k * 0.04) + k * 0.33) % 1;
        const x = dir * (-R + u * R * 2);
        const y = -R * (0.1 + k * 0.17);
        c.fillStyle = cols[k];
        c.fillRect(x - R * 0.05, y, R * 0.1, R * 0.03);
        c.fillStyle = `rgba(255,255,255,0.4)`;
        c.fillRect(x - dir * R * 0.2, y + R * 0.012, R * 0.15, R * 0.006);
      }
      c.strokeStyle = "rgba(255,90,200,0.5)";
      c.lineWidth = 1;
      for (let i = -6; i <= 6; i++) {
        c.beginPath();
        c.moveTo(i * R * 0.05, R * 0.5);
        c.lineTo(i * R * 0.4, R);
        c.stroke();
      }
    },
  },
  {
    // ninja night
    glow: "170,190,255",
    draw(c, R, t) {
      const g = c.createLinearGradient(0, -R, 0, R);
      g.addColorStop(0, "#0a1030");
      g.addColorStop(1, "#27315e");
      c.fillStyle = g;
      c.fillRect(-R, -R, R * 2, R * 2);
      c.fillStyle = "#f4f1da";
      c.beginPath();
      c.arc(-R * 0.3, -R * 0.5, R * 0.2, 0, TAU);
      c.fill();
      c.fillStyle = "rgba(255,255,255,0.85)";
      for (let i = 0; i < 20; i++) {
        const tw = 0.5 + 0.5 * Math.sin(t * 2 + i);
        c.fillRect(((i * 97) % 200) / 100 * R - R, ((i * 53) % 120) / 100 * R - R, 2 * tw + 1, 2 * tw + 1);
      }
      c.fillStyle = "#06081a";
      const roofs = [-0.8, -0.1, 0.6];
      for (const rx of roofs) {
        c.beginPath();
        c.moveTo(rx * R - R * 0.3, R * 0.4);
        c.lineTo(rx * R, R * 0.2);
        c.lineTo(rx * R + R * 0.3, R * 0.4);
        c.fill();
        c.fillRect(rx * R - R * 0.22, R * 0.4, R * 0.44, R);
      }
      const u = (t * 0.25) % 1;
      const nx = -R * 0.8 + u * R * 1.4;
      const ny = R * 0.3 - Math.sin(u * Math.PI) * R * 0.4;
      c.save();
      c.translate(nx, ny);
      c.rotate(u * 6.28 * 1.2);
      c.fillStyle = "#06081a";
      c.beginPath();
      c.arc(0, -R * 0.05, R * 0.04, 0, TAU);
      c.fill();
      c.fillRect(-R * 0.025, -R * 0.02, R * 0.05, R * 0.09);
      c.strokeStyle = "#c8402e";
      c.lineWidth = R * 0.015;
      c.beginPath();
      c.moveTo(-R * 0.04, -R * 0.05);
      c.lineTo(-R * 0.18, -R * 0.02 + Math.sin(t * 12) * R * 0.02);
      c.stroke();
      c.restore();
      const su = (t * 0.6) % 1;
      c.save();
      c.translate(R * 0.9 - su * R * 1.8, -R * 0.05);
      c.rotate(t * 18);
      c.fillStyle = "#e6ecff";
      for (let k = 0; k < 4; k++) {
        c.rotate(TAU / 4);
        c.beginPath();
        c.moveTo(0, 0);
        c.lineTo(R * 0.03, -R * 0.015);
        c.lineTo(R * 0.06, 0);
        c.lineTo(R * 0.03, R * 0.015);
        c.fill();
      }
      c.restore();
    },
  },
];

export default function WorldBg() {
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    if (!canvas || !ctx) return;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    const fine = window.matchMedia("(pointer: fine)").matches;
    const CYCLE = 10;
    let w = 0,
      h = 0,
      raf = 0,
      last = 0,
      visible = false,
      t = 0;
    const mouse = { y: 0.5 };
    let shipY = 0.5;
    const stars = Array.from({ length: 110 }, () => ({
      x: Math.random(),
      y: Math.random(),
      z: 0.2 + Math.random() * 0.8,
    }));
    const puffs: { x: number; y: number; a: number }[] = [];

    const resize = () => {
      const dpr = Math.min(window.devicePixelRatio || 1, 1.25);
      w = window.innerWidth;
      h = window.innerHeight;
      canvas.width = w * dpr;
      canvas.height = h * dpr;
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const ease = (k: number) => k * k * (3 - 2 * k);

    const draw = (dt: number) => {
      ctx.clearRect(0, 0, w, h);
      const idx = Math.floor(t / CYCLE) % WORLDS.length;
      const u = (t % CYCLE) / CYCLE;
      // 0..0.22 warp in, 0.22..0.78 hover, 0.78..1 warp out
      const warp = u < 0.22 ? 1 - ease(u / 0.22) : u > 0.78 ? ease((u - 0.78) / 0.22) : 0;
      const R = Math.min(w * 0.3, h * 0.4) * (w < 640 ? 0.8 : 1);
      const baseX = w < 640 ? w * 0.7 : w * 0.74;
      const px =
        u < 0.22
          ? baseX + (1 - ease(u / 0.22)) * w * 0.6
          : u > 0.78
            ? baseX - ease((u - 0.78) / 0.22) * w * 1.0
            : baseX - (u - 0.22) * w * 0.05;
      const py = h * 0.52;
      // stars: horizontal streaks that stretch during a warp
      for (const s of stars) {
        s.x -= (0.0008 + warp * 0.02) * s.z * dt;
        if (s.x < -0.05) {
          s.x = 1.05;
          s.y = Math.random();
        }
        const len = 1 + warp * 60 * s.z;
        ctx.strokeStyle = `rgba(239,233,223,${0.25 + s.z * 0.5})`;
        ctx.lineWidth = s.z * 1.6;
        ctx.beginPath();
        ctx.moveTo(s.x * w, s.y * h);
        ctx.lineTo(s.x * w + len, s.y * h);
        ctx.stroke();
      }
      // planet
      const wd = WORLDS[idx];
      const gl = ctx.createRadialGradient(px, py, R * 0.9, px, py, R * 1.5);
      gl.addColorStop(0, `rgba(${wd.glow},0.35)`);
      gl.addColorStop(1, `rgba(${wd.glow},0)`);
      ctx.fillStyle = gl;
      ctx.fillRect(px - R * 1.6, py - R * 1.6, R * 3.2, R * 3.2);
      ctx.save();
      ctx.globalAlpha = w < 640 ? 0.4 : 0.7;
      ctx.translate(px, py);
      ctx.beginPath();
      ctx.arc(0, 0, R, 0, TAU);
      ctx.clip();
      wd.draw(ctx, R, t);
      const sh = ctx.createRadialGradient(-R * 0.35, -R * 0.35, R * 0.2, 0, 0, R * 1.05);
      sh.addColorStop(0, "rgba(255,255,255,0.12)");
      sh.addColorStop(0.7, "rgba(0,0,0,0.05)");
      sh.addColorStop(1, "rgba(0,0,0,0.55)");
      ctx.fillStyle = sh;
      ctx.fillRect(-R, -R, R * 2, R * 2);
      ctx.restore();
      // ship
      shipY += (mouse.y - shipY) * 0.04 * dt;
      const sx = w * 0.12 + Math.sin(t * 0.8) * 10;
      const sy = h * (0.25 + shipY * 0.5) + Math.sin(t * 1.7) * 6;
      puffs.push({ x: sx - 18, y: sy, a: 0.7 });
      for (let i = puffs.length - 1; i >= 0; i--) {
        const p = puffs[i];
        p.x -= (2 + warp * 14) * dt;
        p.a -= 0.025 * dt;
        if (p.a <= 0) {
          puffs.splice(i, 1);
          continue;
        }
        ctx.fillStyle = `rgba(255,170,90,${p.a * 0.6})`;
        ctx.beginPath();
        ctx.arc(p.x, p.y, 2 + p.a * 4, 0, TAU);
        ctx.fill();
      }
      ctx.save();
      ctx.translate(sx, sy);
      ctx.rotate((shipY - 0.5) * 0.3);
      ctx.fillStyle = "#efe9df";
      ctx.beginPath();
      ctx.moveTo(26, 0);
      ctx.quadraticCurveTo(0, -13, -18, -7);
      ctx.lineTo(-18, 7);
      ctx.quadraticCurveTo(0, 13, 26, 0);
      ctx.fill();
      ctx.fillStyle = "#ff6a3d";
      ctx.beginPath();
      ctx.moveTo(-10, -6);
      ctx.lineTo(-22, -16);
      ctx.lineTo(-18, -4);
      ctx.moveTo(-10, 6);
      ctx.lineTo(-22, 16);
      ctx.lineTo(-18, 4);
      ctx.fill();
      ctx.fillStyle = "#7ee0c0";
      ctx.beginPath();
      ctx.arc(8, 0, 5.5, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#f1c9a5";
      ctx.beginPath();
      ctx.arc(8, 1, 3, 0, TAU);
      ctx.fill();
      ctx.fillStyle = "#e9c46a";
      ctx.fillRect(3, -3.4, 10, 1.6);
      ctx.fillRect(5.5, -5.6, 5, 2.4);
      ctx.restore();
    };

    const loop = (now: number) => {
      raf = requestAnimationFrame(loop);
      if (!visible || now - last < 33) return;
      const dt = Math.min(3, (now - last) / 16.67);
      last = now;
      t += 0.0167 * dt;
      draw(dt);
    };

    const onMove = (e: PointerEvent) => {
      mouse.y = e.clientY / window.innerHeight;
    };
    const stop = watchZone((z) => {
      visible = z === "world";
      canvas.style.opacity = visible ? "1" : "0";
    });
    resize();
    window.addEventListener("resize", resize);
    if (fine) window.addEventListener("pointermove", onMove, { passive: true });
    if (reduced) {
      t = CYCLE * 0.4;
      draw(0);
    } else raf = requestAnimationFrame(loop);
    return () => {
      cancelAnimationFrame(raf);
      stop();
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onMove);
    };
  }, []);

  return (
    <canvas
      ref={ref}
      aria-hidden="true"
      className="world pointer-events-none fixed inset-0 -z-10 size-full opacity-0 transition-opacity duration-700"
    />
  );
}
