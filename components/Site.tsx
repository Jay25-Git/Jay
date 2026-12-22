"use client";

import { useEffect, useState } from "react";
import Board, { Folder } from "./Board";
import { ProjectArt } from "./Art";
import {
  profile, experience, projects, stats, about, skillGroups, edge, status, openSource, education, mergedCount,
} from "@/data/content";

const NAV = [
  ["desk", "Desk"],
  ["work", "Work"],
  ["projects", "Projects"],
  ["skills", "Skills"],
  ["open-source", "Open source"],
  ["contact", "Contact"],
] as const;

const ROLE_SHORT: Record<string, [string, string]> = {
  studlyf: ["Full-stack", "intern"],
  nokto: ["Co-", "founder"],
  vindago: ["Backend", "intern"],
  aquapzone: ["Web &", "design"],
};
const ROLE_THEME = ["cream", "burg", "ink", "sun"];
const PROJECT_TAG: Record<string, string> = {
  noktoleads: "AI agent · in production",
  dryrun: "AI debugger · building",
  paytrail: "Full-stack · PWA",
  noktoprep: "AI planner · building",
};

const openDesk = () => window.dispatchEvent(new Event("open-desk"));

function FloatingDesk() {
  const [show, setShow] = useState(false);
  useEffect(() => {
    const on = () => {
      const desk = document.getElementById("desk")?.getBoundingClientRect();
      const deskInView = desk ? desk.top < window.innerHeight * 0.6 && desk.bottom > window.innerHeight * 0.4 : false;
      setShow(window.scrollY > window.innerHeight * 0.7 && !deskInView);
    };
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <button className={`float-desk ${show ? "show" : ""}`} onClick={openDesk} aria-label="Open my desk, an interactive board">
      <span className="fd-pin" />
      <span>Open my desk</span>
    </button>
  );
}

function useReveal() {
  useEffect(() => {
    const els = document.querySelectorAll("[data-reveal]");
    const io = new IntersectionObserver(
      (entries) => entries.forEach((e) => { if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); } }),
      { threshold: 0.12 }
    );
    els.forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

function Nav() {
  const [solid, setSolid] = useState(false);
  const [open, setOpen] = useState(false);
  useEffect(() => {
    const on = () => setSolid(window.scrollY > 40);
    on();
    window.addEventListener("scroll", on, { passive: true });
    return () => window.removeEventListener("scroll", on);
  }, []);
  return (
    <header className={`topbar ${solid ? "solid" : ""} ${open ? "open" : ""}`}>
      <a href="#top" className="wordmark" onClick={() => setOpen(false)}>Jai Vishnu</a>
      <nav className="navlinks" aria-label="Sections">
        {NAV.map(([id, label]) => <a key={id} href={`#${id}`} className={id === "desk" ? "nav-desk" : undefined} onClick={() => setOpen(false)}>{label}</a>)}
      </nav>
      <a className="nav-cta" href={`mailto:${profile.email}`}>Say hi →</a>
      <button className="menu" aria-label="Menu" aria-expanded={open} onClick={() => setOpen((o) => !o)}><span /><span /></button>
    </header>
  );
}

function Hero() {
  const stack = ["LLM agents", "FastAPI", "Next.js", "Vision LLMs", "PostgreSQL", "RAG", "TypeScript", "Playwright", "Flutter", "Agent evals", "Supabase", "Docker"];
  return (
    <section className="hero-s" id="top">
      <div className="wrap hero-grid">
        <div>
          <p className="kicker">AI/ML engineer · Full-stack · Hyderabad</p>
          <h1 className="giant">Jai<br />Vishnu</h1>
          <p className="lede">I build LLM agents, vision pipelines and the full-stack products around them. Co-founder of <b>Nokto</b>, full-stack intern at <b>Studlyf</b>, CS at <b>BITS Pilani</b>.</p>
          <div className="acts">
            <button className="b b-light" onClick={openDesk}>📌 Explore my desk</button>
            <a className="b b-ghost" href="#work">See my work ↓</a>
            <a className="b b-ghost" href={profile.resume} target="_blank" rel="noreferrer">Resume ↗</a>
            <a className="b b-ghost" href={profile.links.github} target="_blank" rel="noreferrer">GitHub ↗</a>
          </div>
        </div>
        <aside className="status-card" aria-label="Current status">
          <div className="status-head"><span className="live" /> Right now</div>
          {status.map((s) => (
            <div key={s.k} className="status-row"><span>{s.k}</span><b>{s.v}</b></div>
          ))}
        </aside>
      </div>
      <div className="marquee" aria-hidden="true">
        <div className="track">{[...stack, ...stack].map((t, i) => <span key={i}>{t} <i>✦</i></span>)}</div>
      </div>
    </section>
  );
}

function Work({ onOpen }: { onOpen: (k: string) => void }) {
  return (
    <section className="sec cream" id="work">
      <div className="wrap">
        <p className="over">Experience</p>
        <h2 className="title" data-reveal>Real work.<br />Real users.</h2>
        <p className="intro" data-reveal>Four roles across an agency, two startups and a business portal. Every one of them shipped to people who use it.</p>
        <div className="deck">
          {experience.map((j, i) => (
            <article key={j.id} className={`job ${ROLE_THEME[i]}`} style={{ top: 96 + i * 18 }} data-reveal>
              <div className="role-left">
                <h3 className="role-big">{ROLE_SHORT[j.id][0]}<br />{ROLE_SHORT[j.id][1]}</h3>
                <p className="role-org">→ {j.org}</p>
                <p className="role-when">{j.when} · {j.where}</p>
              </div>
              <div className="role-right">
                <p className="role-head">{j.headline}</p>
                {j.story?.map((para) => <p key={para}>{para}</p>)}
                <p className="role-close">{j.closer}</p>
                <div className="tags">{j.stack.map((s) => <span key={s} className="pill">{s}</span>)}</div>
                <div className="acts">
                  <button className="b b-dark sm" onClick={() => onOpen(`job:${j.id}`)}>View details ↗</button>
                  {j.url && <a className="b b-line sm" href={j.url} target="_blank" rel="noreferrer">{j.url.replace(/^https?:\/\//, "").replace(/\/$/, "")} ↗</a>}
                </div>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Stats() {
  return (
    <section className="stats ink">
      <div className="wrap stats-grid">
        {stats.map((s) => (
          <div key={s.label} className="stat" data-reveal>
            <b>{s.value}</b>
            <span>{s.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}

function About() {
  return (
    <section className="sec cream" id="about">
      <div className="wrap about-grid">
        <h2 className="title" data-reveal>About<br />me.</h2>
        <div>
          <p className="about-intro" data-reveal>{about.intro}</p>
          {about.paragraphs.map((p) => <p key={p} className="about-p" data-reveal>{p}</p>)}
          <p className="punch" data-reveal>{about.punch[0]}<br />{about.punch[1]}</p>
        </div>
      </div>
    </section>
  );
}

function Projects({ onOpen }: { onOpen: (k: string) => void }) {
  return (
    <section className="sec ink" id="projects">
      <div className="wrap">
        <p className="over">Selected work</p>
        <h2 className="title" data-reveal>Projects.</h2>
        <p className="intro" data-reveal>AI agents, developer tools and full-stack products. Open a case study for the full story.</p>
        <div className="proj-grid">
          {projects.map((p, i) => (
            <article key={p.id} className="proj" data-reveal>
              <button className="proj-shot" onClick={() => onOpen(`project:${p.id}`)} aria-label={`Open ${p.name} case study`}>
                <ProjectArt kind={p.art} />
              </button>
              <p className="proj-tag">{String(i + 1).padStart(2, "0")} · {PROJECT_TAG[p.id]}</p>
              <h3>{p.name}</h3>
              <p className="proj-blurb">{p.blurb}</p>
              <div className="tags">{p.stack.map((s) => <span key={s} className="pill">{s}</span>)}</div>
              <div className="acts">
                <button className="b b-light sm" onClick={() => onOpen(`project:${p.id}`)}>Open case study ↗</button>
                <a className="b b-ghost sm" href={p.repo} target="_blank" rel="noreferrer">GitHub ↗</a>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}

function Skills() {
  return (
    <section className="sec cream" id="skills">
      <div className="wrap">
        <p className="over">What I work with</p>
        <h2 className="title" data-reveal>Skills.</h2>
        <div className="skill-grid">
          {skillGroups.map((g) => (
            <div key={g.n} className="sk" data-reveal>
              <span className="skill-n">{g.n}</span>
              <h3>{g.title}</h3>
              <p className="skill-line">{g.line}</p>
              <div className="tags">{g.items.map((t) => <span key={t} className="pill">{t}</span>)}</div>
              <p className="skill-close">{g.close}</p>
            </div>
          ))}
        </div>
        <div className="edge" data-reveal>
          <p className="over light">{edge.title}</p>
          <div className="edge-items">{edge.items.map((t) => <span key={t}>{t}</span>)}</div>
          <p className="edge-line">{edge.line}</p>
        </div>
      </div>
    </section>
  );
}

function OpenSource() {
  const [copied, setCopied] = useState(false);
  const cmd = "pip install jaivishnu-sdk";
  return (
    <section className="sec burg" id="open-source">
      <div className="wrap os-grid">
        <div>
          <p className="over light">Community</p>
          <h2 className="title" data-reveal>Open<br />source.</h2>
          <p className="intro light" data-reveal>{mergedCount} pull requests merged across FOSSASIA and Accord Project, with more open at Sugar Labs. I'm part of the Fellowship for Open Source, with Accord Project as my main org, and I'm working toward GSoC 2027.</p>
        </div>
        <div className="os-cards">
          {openSource.map((o) => (
            <div key={o.org} className="os-card" data-reveal>
              <div className="os-top">
                <b>{o.org}</b>
                <span className={`os-badge ${o.merged.length ? "" : "dim"}`}>{o.merged.length ? `${o.merged.length} merged` : "PRs open"}</span>
              </div>
              {o.merged.length > 0 && (
                <ul className="os-prs">
                  {o.merged.map((pr) => (
                    <li key={pr.url}>
                      <a href={pr.url} target="_blank" rel="noreferrer" title={`${pr.repo} #${pr.n}: ${pr.title}`}>
                        <span className="os-num">#{pr.n}</span>
                        <span className="os-t">{pr.title}</span>
                      </a>
                    </li>
                  ))}
                </ul>
              )}
              <a className="os-link" href={o.url} target="_blank" rel="noreferrer">All my {o.org} PRs ↗</a>
            </div>
          ))}
          <div className="term" data-reveal>
            <p className="term-label">My portfolio, as a Python package</p>
            <code>$ {cmd}</code>
            <button
              className="b b-light sm"
              onClick={() => navigator.clipboard?.writeText(cmd).then(() => { setCopied(true); setTimeout(() => setCopied(false), 1500); }, () => {})}
            >
              {copied ? "Copied ✓" : "Copy command"}
            </button>
          </div>
        </div>
      </div>
    </section>
  );
}

function Desk() {
  return (
    <section className="sec dark-cork" id="desk">
      <div className="wrap">
        <p className="over light">Interactive · try it</p>
        <h2 className="title" data-reveal>My desk.</h2>
        <p className="intro light" data-reveal>My whole portfolio, pinned to a board you can play with. Drag notes around, open the polaroids, take the tour, or switch the lights off.</p>
        <div className="acts desk-acts">
          <button className="b b-light" onClick={openDesk}>⤢ Open full screen</button>
        </div>
        <Board embedded />
      </div>
    </section>
  );
}

function Academics() {
  return (
    <section className="sec cream" id="academics">
      <div className="wrap">
        <p className="over">Education</p>
        <h2 className="title" data-reveal>Academics.</h2>
        <div className="acad">
          {education.map((e) => (
            <div key={e.school} className="acad-row" data-reveal>
              <h3>{e.school}</h3>
              <p>{e.detail}</p>
              <span>{e.when || "\u00a0"}</span>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}

function Contact() {
  const links = [
    ["LinkedIn", "jay-vishnu", profile.links.linkedin],
    ["GitHub", "Jay25-Git", profile.links.github],
    ["LeetCode", "jay_vishnu205", profile.links.leetcode],
    ["Resume", "PDF, 1 page", profile.resume],
  ];
  return (
    <section className="sec burg contact" id="contact">
      <div className="wrap">
        <p className="over light">Contact</p>
        <h2 className="giant" data-reveal>Let&apos;s build<br />something.</h2>
        <p className="intro light" data-reveal>Hiring for AI/ML or full-stack, or building something with LLMs? I&apos;d like to hear about it.</p>
        <a className="mail" href={`mailto:${profile.email}`} data-reveal>{profile.email} ↗</a>
        <div className="contact-grid">
          {links.map(([k, v, href]) => (
            <a key={k} href={href} target="_blank" rel="noreferrer" className="contact-card" data-reveal>
              <span>{k}</span><b>{v} ↗</b>
            </a>
          ))}
        </div>
        <footer className="foot">
          <span>© 2026 {profile.name}</span>
          <a href="#top">Back to top ↑</a>
        </footer>
      </div>
    </section>
  );
}

export default function Site() {
  const [open, setOpen] = useState<string | null>(null);
  useReveal();
  useEffect(() => {
    const onKey = (e: KeyboardEvent) => { if (e.key === "Escape") setOpen(null); };
    window.addEventListener("keydown", onKey);
    return () => window.removeEventListener("keydown", onKey);
  }, []);
  return (
    <>
      <Nav />
      <main>
        <Hero />
        <Desk />
        <Work onOpen={setOpen} />
        <Stats />
        <About />
        <Projects onOpen={setOpen} />
        <Skills />
        <OpenSource />
        <Academics />
        <Contact />
      </main>
      <FloatingDesk />
      {open && <Folder openKey={open} onClose={() => setOpen(null)} />}
    </>
  );
}
