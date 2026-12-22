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
  art: "leads" | "dryrun" | "paytrail" | "noktoprep";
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
  {
    id: "noktoprep",
    name: "NoktoPrep",
    kicker: "AI daily planner",
    blurb: "A planner for daily routines and long goals, with AI that plans your day from one sentence.",
    stack: ["Next.js", "Supabase", "Claude API", "Vercel"],
    repo: "https://github.com/Jay25-Git/NoktoPrep",
    art: "noktoprep",
    status: "building",
    bullets: [
      "Full-stack daily-routine planner: every routine item is a tile, and goals hold their own separate tasks.",
      "Public sign-up and login, with every account private: no one can see another person's dashboard or tasks.",
      "AI features: plan-my-day from a single sentence, and suggested next steps for each goal.",
      "Styled to match the Nokto brand, with a dark mode; deployed on Vercel.",
    ],
  },
];

export type Job = {
  id: string;
  headline?: string;
  story?: string[];
  closer?: string;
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
    headline: "I build the hackathon engine for a proof-of-work hiring platform.",
    story: ["STUDLYF is where students prove what they can do and hiring teams come to look. I own the hackathon flow end to end: teams register, submit, get judged and walk away with a certificate anyone can verify.", "Before any of that, I cleaned house. Two demo codebases became one repo: a React frontend, a FastAPI backend, and none of the dead scripts, half-built Node server or unused deploy configs."],
    closer: "One repo. One flow. Judged by a weighted rubric, not vibes.",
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
    headline: "Started an agency. Shipped paid work for real clients.",
    story: ["Nokto is the AI and web agency I co-founded. We design and build production apps end to end: FastAPI and PostgreSQL on the back, React and Next.js in TypeScript on the front.", "We've delivered paid builds, including a school management system with parent, teacher and admin portals plus WhatsApp automation. Every build reuses one standard stack and a shared component library, so new clients get tested parts instead of fresh bugs.", "Our own AI lead engine, NoktoLeads, brought in most of our clients."],
    closer: "Not just writing code. Finding clients, shipping, and keeping it running.",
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
    headline: "Backend for an app that went live on the Play Store.",
    story: ["At Vindago I built FastAPI services for Kakinada Matters, a city app for web and mobile with five kinds of users: admins, users, moderators, testers and businesses. I designed the role-based access that decides what each of them can see and change.", "I worked across the backend, the admin portal and the Flutter app in 25+ pull requests, set up AWS S3 for media, wired in AWS and Azure services, and helped ship it to production on Google Play."],
    closer: "25+ PRs. Five roles. Shipped to real users.",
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
    headline: "One portal that changes its whole look for two businesses.",
    story: ["AquaPzone runs two divisions, water RO plants and solar installations. I built a single React portal for both, where a global theme switches the colours, type and content based on what the visitor came for."],
    closer: "One codebase, two brands.",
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

export type MergedPR = { repo: string; n: number; title: string; url: string };

export const openSource: { org: string; repo: string; url: string; merged: MergedPR[] }[] = [
  {
    org: "FOSSASIA",
    repo: "eventyay",
    url: "https://github.com/pulls?q=is%3Apr+author%3AJay25-Git+org%3Afossasia",
    merged: [
      { repo: "eventyay", n: 8435, title: "Use the shared drag handle on the organiser forms list", url: "https://github.com/fossasia/eventyay/pull/8435" },
      { repo: "eventyay-interpretation", n: 165, title: "Add the missing migration for the manual interpreter choice", url: "https://github.com/fossasia/eventyay-interpretation/pull/165" },
    ],
  },
  {
    org: "Accord Project",
    repo: "apap",
    url: "https://github.com/pulls?q=is%3Apr+author%3AJay25-Git+org%3Aaccordproject",
    merged: [
      { repo: "apap", n: 504, title: "Add getStateTypes to the author metadata template fake", url: "https://github.com/accordproject/apap/pull/504" },
      { repo: "apap", n: 469, title: "Set the LCP Link headers on agreements fetched by URI", url: "https://github.com/accordproject/apap/pull/469" },
      { repo: "apap", n: 446, title: "Accept the agreement URI on the trigger, convert, terms and legal-context routes", url: "https://github.com/accordproject/apap/pull/446" },
      { repo: "template-playground", n: 1261, title: "Keep Back and Next together when the footer wraps", url: "https://github.com/accordproject/template-playground/pull/1261" },
    ],
  },
  {
    org: "Sugar Labs",
    repo: "musicblocks",
    url: "https://github.com/sugarlabs/musicblocks/pulls?q=author%3AJay25-Git",
    merged: [],
  },
];

export const mergedCount = openSource.reduce((n, o) => n + o.merged.length, 0);

export type StickyColor = "yellow" | "pink" | "blue" | "green" | "orange" | "white";

// ---------- long-form site content ----------

export const stats = [
  { value: "4", label: "roles in under 2 years" },
  { value: "25+", label: "PRs shipped at Vindago" },
  { value: "90+", label: "tests behind NoktoLeads" },
  { value: "6", label: "open-source PRs merged" },
];

export const about = {
  intro: "I'm Jai — an engineer who puts AI into products people actually use.",
  paragraphs: [
    "I like the part of AI work that happens after the demo: the tools an agent is allowed to call, the guardrails that stop it from making things up, the eval suite that tells you whether a change made it better or worse. NoktoLeads, the agent I built for Nokto, runs a real sales funnel because of that work, not despite it.",
    "Underneath the AI I'm a backend engineer. I've designed role-based access for apps with five kinds of users, kept money exact down to the paisa, and merged messy codebases into one that a team can work in.",
    "I study CS at BITS Pilani and AI & ML at NIAT at the same time, intern as a full-stack developer at Studlyf, and run Nokto on the side.",
  ],
  punch: ["I don't stop at the model.", "I ship the whole product around it."],
};

export const skillGroups = [
  { n: "01", title: "AI / LLM engineering", line: "Agents that are tested, not hoped for.", items: ["Tool-calling agents", "Vision LLMs (Llama 4)", "RAG · BM25 retrieval", "Agent eval suites", "Guardrails", "Gemini · Claude APIs"], close: "Evals first. Demos second." },
  { n: "02", title: "Backend systems", line: "The part users never see and always feel.", items: ["FastAPI", "Django", "Node.js", "PostgreSQL · MySQL · SQLite", "REST API design", "Role-based access"], close: "Structured. Typed. Boring in the good way." },
  { n: "03", title: "Frontend + mobile", line: "Interfaces that load fast and make sense.", items: ["React", "Next.js", "TypeScript", "Tailwind · Framer Motion", "Flutter", "PWAs"], close: "Web to mobile, same standard." },
  { n: "04", title: "Tools + cloud", line: "Shipping is a skill too.", items: ["Playwright", "pytest", "Docker", "AWS S3 · Azure", "Git (rebase, conflicts)", "Vercel · Render"], close: "If it isn't tested, it isn't done." },
];

export const edge = {
  title: "The unfair advantage",
  items: ["Running an agency", "Finding clients", "Shipping paid work"],
  line: "I know how to build it and how to get it in front of people.",
};

export const status = [
  { k: "Building", v: "Dry Run + hackathons at Studlyf" },
  { k: "Contributing", v: "FOSSASIA · Accord Project · Fellowship for Open Source" },
  { k: "Aiming for", v: "AI/ML engineering roles · GSoC 2027" },
];
