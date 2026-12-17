import { test } from "node:test";
import assert from "node:assert/strict";
import { existsSync, readFileSync } from "node:fs";
import {
  agencyPhotos,
  cafePhotos,
  hobbies,
  clayViews,
  drawingViews,
  finalStills,
  modelTop,
  mouseStages,
  sketchViews,
  volunteering,
} from "../src/data/life.ts";

const photos = [
  ...agencyPhotos,
  ...cafePhotos,
  ...hobbies.map((h) => h.photo),
  ...volunteering.flatMap((v) => (v.photo ? [v.photo] : [])),
  ...mouseStages.flatMap((s) => s.photos),
  ...sketchViews,
  ...clayViews,
  ...drawingViews,
  ...finalStills,
  modelTop,
];

test("every photo exists, has alt text and a caption", () => {
  for (const p of photos) {
    assert.ok(existsSync(`public${p.src}`), `missing file: ${p.src}`);
    assert.ok(p.alt.length > 15, `short alt: ${p.src}`);
    assert.ok(p.caption.trim(), `no caption: ${p.src}`);
  }
});

test("published photo copies carry no EXIF or XMP metadata", () => {
  for (const p of photos) {
    const b = readFileSync(`public${p.src}`).toString("latin1");
    assert.ok(!b.includes("EXIF") && !b.includes("XMP "), `metadata in ${p.src}`);
  }
});

test("the resume link points to a file that exists", async () => {
  const { profile } = await import("../src/data/site.ts");
  assert.ok(profile.resume.endsWith(".pdf"));
  assert.ok(existsSync(`public${profile.resume}`), "resume file missing");
});
