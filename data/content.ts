// Everything written on the board lives here. Edit this file to update the site.

export const profile = {
  name: "B. Jai Vishnu Vardhan Rao",
  short: "Jai",
  title: "AI/ML Engineer",
  tagline: "I build LLM agents, vision pipelines and the full-stack apps around them.",
  location: "Hyderabad, India",
  email: "vishnuvardhan2050@gmail.com",
  resume: "/resume.pdf",
  links: {
    github: "https://github.com/Jay25-Git",
    linkedin: "https://www.linkedin.com/in/jay-vishnu/",
    leetcode: "https://leetcode.com/u/jay_vishnu205/",
    codeforces: "https://codeforces.com/profile/Jay_vishnu",
    codechef: "https://www.codechef.com/users/j_oncrack",
    nokto: "https://github.com/NoktoLabs",
  },
};

export type Project = {
  id: string;
  name: string;
  kicker: string;
  blurb: string;
  stack: string[];
  repo: string;
  bullets: string[];
  art: "leads" | "dryrun" | "paytrail";
  status?: string;
};

export const projects: Project[] = [
  {
    id: "noktoleads",
    name: "NoktoLeads",
    kicker: "AI lead engine",
    blurb: "A vision-LLM website auditor + a tool-calling WhatsApp sales agent. Brought in most of Nokto's clients.",
    stack: ["FastAPI", "Playwright", "Llama 4 Vision", "RAG", "SQLite"],
    repo: "https://github.com/NoktoLabs/NoktoLeads",
    art: "leads",
    bullets: [
      "Two FastAPI services: a website auditor for Meta-ad leads and a WhatsApp sales agent.",
      "Auditor loads any site in headless Chromium (desktop + mobile), pulls Google PageSpeed data and runs 30+ rule checks.",
      "A vision LLM (Llama 4 Maverick) scores the design from screenshots → a 0–100 score behind a WhatsApp lead-capture gate.",
      "Sales agent: a tool-calling LLM loop with 7 tools that explains the audit, answers from company docs via BM25 retrieval, qualifies the lead and books a call.",
      "Guardrails block any price that no tool returned.",
      "90+ offline pytest tests with fake models and a 15-case agent eval suite; fixed false positives found by auditing real sites.",
    ],
  },
  {
    id: "dryrun",
    name: "Dry Run",
    kicker: "DSA visualizer & AI debugger",
    blurb: "Step through DSA code in 4 languages, watch the pattern animate, and let an AI find the first wrong step.",
    stack: ["TypeScript", "Next.js", "Python", "tree-sitter", "Docker", "LLMs"],
    repo: "https://github.com/Jay25-Git/DryRun",
    art: "dryrun",
    status: "building",
    bullets: [
      "Step-by-step visualizer for Python, C++, Java and JavaScript on one shared execution-trace format.",
      "In-browser tracers (Pyodide, Babel) plus sandboxed C++/Java tracers using tree-sitter instrumentation.",
      "Detects two pointers, sliding window, recursion, DP and graph traversal from the trace — each animated as its own picture.",
      "Designing an AI debugger that finds the first wrong step from a failing test, evaluated on a benchmark of auto-generated buggy solutions.",
    ],
  },
  {
    id: "paytrail",
    name: "PayTrail",
    kicker: "Multi-business payment tracker",
    blurb: "Installable, mobile-first payment tracker where many businesses share one deployment, isolated by row-level security.",
    stack: ["Next.js", "TypeScript", "Supabase", "PWA"],
    repo: "https://github.com/Jay25-Git/PayTrail",
    art: "paytrail",
    bullets: [
      "Many businesses share one deployment, each isolated by Postgres row-level security.",
      "Records payments by site and person with a review queue, dashboard, ledgers and Excel/PDF export.",
      "A scheduled job emails each owner a monthly PDF report.",
      "Money kept exact: amounts summed in paise (never floats), IST month boundaries, soft deletes with a trigger-written audit log, private files via signed URLs.",
    ],
  },
];

export type Job = {
  id: string;
  role: string;
  org: string;
  url?: string;
  when: string;
  where: string;
  summary: string;
  bullets: string[];
  stack: string[];
};

// Newest first
export const experience: Job[] = [
  {
    id: "studlyf",
    role: "Full Stack Developer Intern",
    org: "STUDLYF",
    url: "https://studlyf.in/",
    when: "Nov 2026 – now",
    where: "Hyderabad · Hybrid",
    summary: "Building the hackathon flow for a proof-of-work platform for students and hiring teams.",
    stack: ["React", "Vite", "FastAPI", "MongoDB"],
    bullets: [
      "Building the hackathon flow: team registration, submissions, organizer tools, a weighted-rubric judging portal and verifiable certificates.",
      "Merged the earlier demo codebases into one repo with a React frontend and FastAPI backend, dropping dead scripts, an unfinished Node backend and unused deploy configs.",
    ],
  },
  {
    id: "nokto",
    role: "Co-founder & Engineer",
    org: "Nokto",
    url: "https://github.com/NoktoLabs",
    when: "Apr 2026 – now",
    where: "AI & web architecture agency",
    summary: "Designing and shipping paid, production client builds end to end.",
    stack: ["FastAPI", "PostgreSQL", "Next.js", "TypeScript", "Node.js"],
    bullets: [
      "End-to-end apps with REST APIs and databases (FastAPI/PostgreSQL) and React/Next.js (TypeScript) frontends with a Node.js layer.",
      "Delivered paid client builds, including a school management system with parent, teacher and admin portals plus WhatsApp automation.",
      "Standardised a shared stack and reusable UI components (Next.js, Tailwind, Framer Motion) so every build reuses tested parts.",
    ],
  },
  {
    id: "vindago",
    role: "Backend Engineering Intern",
    org: "Vindago Innovations",
    url: "https://github.com/vindagollc",
    when: "Apr – Jul 2026",
    where: "Hyderabad · Hybrid",
    summary: "FastAPI services for Kakinada Matters — shipped to the Play Store.",
    stack: ["FastAPI", "Flutter", "AWS S3", "Azure"],
    bullets: [
      "Built and maintained FastAPI services and REST APIs for Kakinada Matters, a multi-role web and mobile app.",
      "Role-based access control for 5 user roles (admin, users, moderators, testers, businesses).",
      "25+ pull requests across backend, admin portal and Flutter codebases with a high merge rate.",
      "Set up AWS S3 for media storage and integrated AWS and Azure services; helped ship KKDM to the Google Play Store.",
    ],
  },
  {
    id: "aquapzone",
    role: "Web Dev & Creative Design Intern",
    org: "AquaPzone Enterprises",
    when: "May – Jul 2025",
    where: "Hyderabad · On-site",
    summary: "One React portal that morphs between water-RO and solar divisions.",
    stack: ["React", "Context API"],
    bullets: [
      "Architected a unified React portal for two business divisions (water RO plants and solar installations).",
      "Global theme context dynamically morphs palette, typography and content based on user intent.",
    ],
  },
];

export const education = [
  { school: "BITS Pilani", detail: "B.Sc. Computer Science", when: "Expected 2027" },
  { school: "NxtWave Institute of Advanced Technologies", detail: "Computer Science, AI & ML (concurrent)", when: "" },
  { school: "Narayana Junior College", detail: "Intermediate — 93.8%", when: "" },
];

export const skills: { group: string; color: StickyColor; items: string[] }[] = [
  { group: "AI / ML", color: "pink", items: ["LLM APIs", "Vision LLMs", "AI agents", "Tool calling", "RAG / BM25", "Prompt eng.", "Agent evals"] },
  { group: "Backend", color: "yellow", items: ["FastAPI", "Django", "Node.js", "PostgreSQL", "REST design", "RBAC"] },
  { group: "Frontend", color: "blue", items: ["React", "Next.js", "TypeScript", "Tailwind", "Flutter"] },
  { group: "Tools", color: "green", items: ["Playwright", "pytest", "Docker", "AWS S3", "Azure", "Git"] },
  { group: "Languages", color: "orange", items: ["Python", "C++", "JavaScript", "TypeScript"] },
];

export const openSource = [
  {
    org: "Accord Project",
    repo: "template-playground",
    url: "https://github.com/accordproject/template-playground/pulls?q=author%3AJay25-Git",
  },
  {
    org: "Sugar Labs",
    repo: "musicblocks",
    url: "https://github.com/sugarlabs/musicblocks/pulls?q=author%3AJay25-Git",
  },
];

export type StickyColor = "yellow" | "pink" | "blue" | "green" | "orange" | "white";
