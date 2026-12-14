import { test } from "node:test";
import assert from "node:assert/strict";
import { profile, projects, next } from "../src/data/site.ts";

const all = [...projects, ...next];
const STATUSES = new Set(["live", "building", "done", "planned"]);

test("every project has a title, summary, stack and known status", () => {
  for (const p of all) {
    assert.ok(p.title.trim(), "empty title");
    assert.ok(p.summary.trim().length > 20, `short summary: ${p.title}`);
    assert.ok(p.stack.length > 0, `no stack: ${p.title}`);
    assert.ok(STATUSES.has(p.status), `bad status: ${p.title}`);
  }
});

test("project titles are unique", () => {
  const titles = all.map((p) => p.title);
  assert.equal(new Set(titles).size, titles.length);
});

test("repo links point to the owner's GitHub over https", () => {
  for (const p of all) {
    if (p.repo) assert.match(p.repo, /^https:\/\/github\.com\/YazanAlshareef\/[\w.-]+$/, p.title);
  }
});

test("demo and profile links are absolute https URLs", () => {
  const urls = [...all.map((p) => p.demo).filter(Boolean), profile.github, profile.linkedin];
  for (const u of urls) {
    const parsed = new URL(u);
    assert.equal(parsed.protocol, "https:", u);
  }
});

test("every project screenshot exists in public/ and has alt text", async () => {
  const fs = await import("node:fs");
  for (const p of all) {
    if (!p.image) continue;
    assert.ok(fs.existsSync(new URL(`../public${p.image.src}`, import.meta.url)), `missing ${p.image.src}`);
    assert.ok(p.image.alt.trim().length > 20, `short alt: ${p.title}`);
  }
});

test("every slideshow project says what was built and which tools were used", () => {
  for (const p of all) {
    if (!p.image) continue;
    assert.ok(p.built && p.built.length >= 2, `needs built points: ${p.title}`);
    assert.ok(p.tools && p.tools.length >= 3, `needs tools: ${p.title}`);
    assert.ok(p.demo || p.repo || p.codeNote, `needs a demo or repo link: ${p.title}`);
  }
});

test("every project has a real image", () => {
  for (const p of projects) assert.ok(p.image, `no visual: ${p.title}`);
});

test("every skill says what it enables and where it was used", async () => {
  const { skills } = await import("../src/data/site.ts");
  for (const s of skills) {
    assert.ok(s.enables.length > 20 && s.used.length > 5, s.name);
  }
});

test("the ranking lists every project exactly once", async () => {
  const { projects: ranked } = await import("../src/data/site.ts");
  assert.equal(new Set(ranked.map((p) => p.title)).size, ranked.length);
  assert.deepEqual(ranked.slice(0, 3).map((p) => p.title), ["BridgeKnowledge", "FinWise", "Pokemon Game in C++"]);
});

test("every project has one employer line with no invented numbers", async () => {
  const { projects: all } = await import("../src/data/site.ts");
  for (const p of all) {
    assert.ok(p.proof && p.proof.length > 20, `no proof line: ${p.title}`);
    assert.ok(!/\d/.test(p.proof), `proof line has a number: ${p.title}`);
  }
});
