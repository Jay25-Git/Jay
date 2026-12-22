import { experience, projects, education, skills, openSource, type StickyColor } from "@/data/content";

export type Kind =
  | "hero" | "sticky" | "polaroid" | "index" | "label" | "receipt"
  | "gh" | "skill" | "arena" | "edu" | "composer" | "visitor" | "coffee" | "scribble";

export type ZoneId = "about" | "projects" | "experience" | "opensource" | "skills" | "arena" | "education" | "contact";

export type Item = {
  id: string;
  kind: Kind;
  x: number;
  y: number;
  w: number;
  h: number; // approximate height, used by the minimap
  rot: number;
  zone: ZoneId;
  pin?: "pin" | "tape" | "none";
  pinColor?: string;
  color?: StickyColor;
  ref?: string; // id into content arrays / sticky variant
  text?: string;
};

export type Zone = { id: ZoneId; label: string; x: number; y: number; w: number; h: number };

export const ZONES: Zone[] = [
  { id: "about", label: "About", x: 1500, y: 980, w: 1200, h: 560 },
  { id: "projects", label: "Projects", x: 2780, y: 590, w: 1180, h: 920 },
  { id: "experience", label: "Experience", x: 240, y: 440, w: 900, h: 880 },
  { id: "opensource", label: "Open source", x: 1400, y: 220, w: 1360, h: 380 },
  { id: "skills", label: "Skills", x: 1460, y: 1700, w: 1330, h: 480 },
  { id: "arena", label: "Code arena", x: 2860, y: 1700, w: 720, h: 380 },
  { id: "education", label: "Education", x: 240, y: 1500, w: 1080, h: 460 },
  { id: "contact", label: "Say hi", x: 3640, y: 1700, w: 860, h: 760 },
];

export const WORLD = { w: 4600, h: 2500 };

const L = (id: string, zone: ZoneId, x: number, y: number, text: string, rot = -2): Item => ({
  id, kind: "label", zone, x, y, w: text.length * 30 + 52, h: 64, rot, pin: "tape", text,
});

export function buildItems(): Item[] {
  const items: Item[] = [];

  // ---------- about ----------
  items.push({ id: "hero", kind: "hero", zone: "about", x: 1800, y: 1030, w: 580, h: 420, rot: -1, pin: "tape" });
  items.push({ id: "now", kind: "sticky", zone: "about", x: 1540, y: 1050, w: 220, h: 200, rot: -5, color: "yellow", pin: "pin", ref: "now" });
  items.push({ id: "howto", kind: "sticky", zone: "about", x: 1555, y: 1300, w: 220, h: 220, rot: 3, color: "blue", pin: "pin", pinColor: "#6d0e29", ref: "howto" });
  items.push({ id: "seeking", kind: "sticky", zone: "about", x: 2420, y: 1020, w: 230, h: 210, rot: 4, color: "pink", pin: "pin", ref: "seeking" });
  items.push({ id: "pip", kind: "receipt", zone: "about", x: 2430, y: 1270, w: 240, h: 260, rot: -3, pin: "tape" });

  // ---------- projects ----------
  items.push(L("lbl-projects", "projects", 3150, 610, "PROJECTS"));
  const px = [2810, 3200, 3590];
  const py = [740, 790, 730];
  const pr = [-3, 2, -1.5];
  projects.slice(0, 3).forEach((p, i) =>
    items.push({ id: p.id, kind: "polaroid", zone: "projects", x: px[i], y: py[i], w: 340, h: 470, rot: pr[i], pin: "pin", pinColor: ["#6d0e29", "#141012", "#e9b0c0"][i], ref: p.id })
  );
  items.push({ id: "proj-more", kind: "sticky", zone: "projects", x: 3300, y: 1300, w: 230, h: 170, rot: -3, color: "green", pin: "pin", ref: "more" });
  items.push({ id: "proj-ai", kind: "sticky", zone: "projects", x: 2900, y: 1280, w: 250, h: 180, rot: 2.5, color: "orange", pin: "pin", ref: "aiwhy" });

  // ---------- experience ----------
  items.push(L("lbl-exp", "experience", 470, 460, "EXPERIENCE", 1.5));
  const ex: [number, number, number][] = [[270, 580, -2], [720, 560, 1.5], [740, 960, -1], [280, 990, 1.5]];
  experience.forEach((j, i) =>
    items.push({ id: `job-${j.id}`, kind: "index", zone: "experience", x: ex[i][0], y: ex[i][1], w: 360, h: 270, rot: ex[i][2], pin: "pin", pinColor: "#6d0e29", ref: j.id })
  );

  // ---------- open source ----------
  items.push(L("lbl-os", "opensource", 1840, 250, "OPEN SOURCE", -1));
  openSource.forEach((o, i) =>
    items.push({ id: `os-${i}`, kind: "gh", zone: "opensource", x: 1420 + i * 335, y: 380 + (i % 2) * 25, w: 310, h: 200, rot: [-2, 2, -1][i], pin: "pin", pinColor: "#6d0e29", ref: String(i) })
  );
  items.push({ id: "gsoc", kind: "sticky", zone: "opensource", x: 2440, y: 360, w: 230, h: 190, rot: 4, color: "green", pin: "pin", ref: "gsoc" });

  // ---------- skills ----------
  items.push(L("lbl-skills", "skills", 1900, 1720, "SKILLS"));
  skills.forEach((s, i) =>
    items.push({ id: `skill-${i}`, kind: "skill", zone: "skills", x: 1480 + i * 262, y: 1850 + (i % 2 ? 50 : 0), w: 235, h: 270, rot: [-3, 2, -1, 3, -2][i], color: s.color, pin: "pin", ref: String(i) })
  );

  // ---------- code arena ----------
  items.push(L("lbl-arena", "arena", 3000, 1720, "CODE ARENA", 2));
  (["leetcode", "codeforces", "codechef"] as const).forEach((k, i) =>
    items.push({ id: `arena-${k}`, kind: "arena", zone: "arena", x: 2880 + i * 230, y: 1850 + (i === 1 ? 40 : 0), w: 210, h: 200, rot: [-3, 2, -2][i], pin: "pin", pinColor: "#6d0e29", ref: k })
  );

  // ---------- education ----------
  items.push(L("lbl-edu", "education", 450, 1520, "EDUCATION", -1.5));
  education.forEach((e, i) =>
    items.push({ id: `edu-${i}`, kind: "edu", zone: "education", x: 270 + i * 345, y: 1660 + (i === 1 ? 40 : 0), w: 320, h: 150, rot: [1.5, -2, 1][i], pin: "tape", ref: String(i) })
  );

  // ---------- contact ----------
  items.push(L("lbl-contact", "contact", 3740, 1720, "SAY HI", -3));
  items.push({ id: "composer", kind: "composer", zone: "contact", x: 3700, y: 1840, w: 330, h: 370, rot: 1.5, color: "yellow", pin: "pin" });
  items.push({ id: "links", kind: "sticky", zone: "contact", x: 3740, y: 2250, w: 280, h: 190, rot: -2.5, color: "white", pin: "pin", pinColor: "#6d0e29", ref: "links" });

  // ---------- decor ----------
  items.push({ id: "coffee-1", kind: "coffee", zone: "about", x: 1270, y: 760, w: 170, h: 170, rot: 0, pin: "none" });
  items.push({ id: "coffee-2", kind: "coffee", zone: "skills", x: 3350, y: 2260, w: 170, h: 170, rot: 0, pin: "none" });
  items.push({ id: "scrib-1", kind: "scribble", zone: "projects", x: 3600, y: 1250, w: 0, h: 40, rot: -4, pin: "none", text: "↑ click a polaroid to open it" });
  items.push({ id: "scrib-2", kind: "scribble", zone: "experience", x: 470, y: 1290, w: 0, h: 40, rot: 2, text: "red string = the timeline", pin: "none" });

  return items;
}

// Red strings between item pins: [from, to]
export const STRINGS: [string, string][] = [
  ["job-aquapzone", "job-vindago"],
  ["job-vindago", "job-nokto"],
  ["job-nokto", "job-studlyf"],
  ["noktoleads", "dryrun"],
  ["dryrun", "paytrail"],
    ["os-0", "os-1"],
  ["os-1", "os-2"],
  ["os-2", "gsoc"],
];

export const TOUR: { zone: ZoneId; text: string }[] = [
  { zone: "about", text: "Hi, I'm Jai 👋 This is my board. Everything here is real work: drag notes around, open cards, make a mess." },
  { zone: "projects", text: "The good stuff. NoktoLeads is an AI agent that runs a real sales funnel. Click any polaroid for the full story." },
  { zone: "experience", text: "Four roles, one red string. Agency co-founder, two backend/full-stack internships and a design internship." },
  { zone: "opensource", text: "6 PRs merged at FOSSASIA and Accord Project, more open at Sugar Labs, on the way to GSoC 2027." },
  { zone: "skills", text: "The toolbox: LLM agents and evals up front, FastAPI + Next.js underneath." },
  { zone: "arena", text: "Competitive programming keeps the DSA sharp." },
  { zone: "education", text: "BITS for CS, NIAT for AI/ML, side by side." },
  { zone: "contact", text: "Leave me a note before you go. Hit send and it lands straight in my inbox." },
];
