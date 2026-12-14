import type { Theme } from "./site";

/** One colour per project (as "r,g,b"). It tints the whole page, the card, the dots, the tags and the buttons. */
export const ACCENT: Record<Theme, string> = {
  school: "232,143,160",
  money: "80,210,120",
  pixels: "255,106,61",
  sun: "255,176,40",
  docs: "100,160,255",
  eval: "235,90,200",
  invoice: "70,200,230",
  shield: "150,110,255",
  numbers: "170,220,60",
  mosque: "30,170,150",
  adhkar: "235,190,90",
  bell: "240,80,80",
  csv: "255,225,100",
  score: "200,160,255",
  keys: "60,100,230",
  cells: "255,140,90",
  database: "80,140,200",
  prompt: "160,255,180",
};
