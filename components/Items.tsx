"use client";

import { useState } from "react";
import { profile, projects, experience, education, skills, openSource } from "@/data/content";
import { ProjectArt } from "./Art";
import type { Item } from "./layout";

export type VisitorNote = { id: string; text: string; name: string; x: number; y: number; rot: number; color: string };

const color = (c?: string) => (c ? `var(--${c})` : "var(--yellow)");

function StickyBody({ ref_ }: { ref_?: string }) {
  switch (ref_) {
    case "now":
      return (
        <>
          <h4>RIGHT NOW</h4>
          <ul>
            <li>hackathon flow @ Studlyf</li>
            <li>building Dry Run</li>
            <li>open-source PRs</li>
          </ul>
        </>
      );
    case "howto":
      return (
        <>
          <h4>HOW TO EXPLORE</h4>
          <ul>
            <li>drag the cork to move</li>
            <li>scroll / pinch to zoom</li>
            <li>drag any note</li>
            <li>click cards to open</li>
          </ul>
        </>
      );
    case "seeking":
      return (
        <>
          <h4>LOOKING FOR</h4>
          <p>AI/ML engineering roles where I can ship agents to real users.</p>
          <span className="stamp" style={{ right: 6, bottom: -10 }}>HIRE ME</span>
        </>
      );
    case "more":
      return (
        <>
          <h4>MORE ON GITHUB</h4>
          <p>
            <a href={profile.links.github} target="_blank" rel="noreferrer">Jay25-Git</a> and{" "}
            <a href={profile.links.nokto} target="_blank" rel="noreferrer">NoktoLabs</a> →
          </p>
        </>
      );
    case "aiwhy":
      return (
        <>
          <h4>WHY AI ENGINEERING</h4>
          <p>I like the part after the demo: evals, guardrails and tests that make an LLM safe to put in front of customers.</p>
        </>
      );
    case "links":
      return (
        <>
          <h4>FIND ME</h4>
          <ul className="plain">
            <li><a href={`mailto:${profile.email}`}>{profile.email}</a></li>
            <li><a href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a> · <a href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a></li>
            <li><a href={profile.resume} target="_blank" rel="noreferrer">grab my resume (PDF)</a></li>
          </ul>
        </>
      );
    case "gsoc":
      return (
        <>
          <h4>NEXT UP</h4>
          <p>☐ GSoC 2027</p>
          <p>☑ merged at FOSSASIA</p>
          <p>☑ merged at Accord Project</p>
        </>
      );
    default:
      return null;
  }
}

function Hero({ onTour }: { onTour: () => void }) {
  return (
    <div className="hero">
      <p className="eyebrow">hello, I&apos;m</p>
      <h1>{profile.name}</h1>
      <span className="role">{profile.title.toUpperCase()} · FULL-STACK</span>
      <p className="tag">
        {profile.tagline} Co-founder at <b>Nokto</b>, full-stack intern at <b>Studlyf</b>, studying CS at <b>BITS</b>.
      </p>
      <p className="loc">📍 {profile.location}</p>
      <div className="btnrow">
        <button className="btn primary" onClick={onTour}>▶ Take the tour</button>
        <a className="btn" href={profile.resume} target="_blank" rel="noreferrer">Resume</a>
        <a className="btn" href={profile.links.github} target="_blank" rel="noreferrer">GitHub</a>
        <a className="btn" href={profile.links.linkedin} target="_blank" rel="noreferrer">LinkedIn</a>
        <a className="btn" href={`mailto:${profile.email}`}>Email</a>
      </div>
    </div>
  );
}

function Receipt() {
  const [copied, setCopied] = useState(false);
  const cmd = "pip install jaivishnu-sdk";
  return (
    <div className="receipt">
      <div className="c"><b>PyPI GENERAL STORE</b><br />receipt #0001</div>
      <hr />
      <div className="line"><span>jaivishnu-sdk</span><span>×1</span></div>
      <div className="line"><span>portfolio, in your terminal</span><span>₹0</span></div>
      <hr />
      <div className="cmd">{cmd}</div>
      <button
        className="copy"
        onClick={() => {
          navigator.clipboard?.writeText(cmd).then(() => setCopied(true), () => setCopied(false));
          setTimeout(() => setCopied(false), 1600);
        }}
      >
        {copied ? "copied ✓" : "copy command"}
      </button>
      <hr />
      <div className="c">thank you, come again</div>
    </div>
  );
}

function Composer({ onPin }: { onPin: (text: string, name: string) => void }) {
  const [text, setText] = useState("");
  const [name, setName] = useState("");
  const body = encodeURIComponent(`${text}\n\n— ${name || "a visitor"}`);
  return (
    <div className="sticky composer" style={{ ["--c" as string]: "var(--yellow)" }}>
      <h4>LEAVE A NOTE</h4>
      <textarea rows={4} placeholder="Say hi, share a role, ask about a project…" value={text} onChange={(e) => setText(e.target.value)} data-nodrag />
      <input placeholder="— your name" value={name} onChange={(e) => setName(e.target.value)} data-nodrag />
      <div className="actions">
        <a className="btn primary" href={`mailto:${profile.email}?subject=${encodeURIComponent("Note from your board")}&body=${body}`}>✉ Send to Jai</a>
        <button className="btn" disabled={!text.trim()} onClick={() => { onPin(text.trim(), name.trim()); setText(""); }}>📌 Pin it</button>
      </div>
      <p className="fine">“Pin it” sticks your note on this board in your browser only. “Send” opens an email to me.</p>
    </div>
  );
}

export function ItemBody({ item, onOpen, onTour, onPin }: {
  item: Item;
  onOpen: (key: string) => void;
  onTour: () => void;
  onPin: (text: string, name: string) => void;
}) {
  switch (item.kind) {
    case "hero":
      return <Hero onTour={onTour} />;
    case "sticky":
      return <div className="sticky" style={{ ["--c" as string]: color(item.color) }}><StickyBody ref_={item.ref} /></div>;
    case "label":
      return <div className="label">{item.text}</div>;
    case "receipt":
      return <Receipt />;
    case "polaroid": {
      const p = projects.find((x) => x.id === item.ref)!;
      return (
        <div className="polaroid">
          <div className="shot">
            {p.status && <span className="badge">{p.status}</span>}
            <ProjectArt kind={p.art} />
          </div>
          <div className="cap">
            <h3>{p.name}</h3>
            <p className="k">{p.kicker}</p>
            <p>{p.blurb}</p>
            <div className="chips">{p.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
            <span className="open-hint">open the file →</span>
          </div>
        </div>
      );
    }
    case "index": {
      const j = experience.find((x) => x.id === item.ref)!;
      return (
        <div className="index">
          <div className="head">
            <span className="when">{j.when} · {j.where}</span>
            <h3>{j.role}</h3>
            <span className="org">{j.org}</span>
          </div>
          <div className="body"><p>{j.summary}</p></div>
          <div className="chips">{j.stack.map((s) => <span className="chip" key={s}>{s}</span>)}</div>
        </div>
      );
    }
    case "gh": {
      const o = openSource[Number(item.ref)];
      return (
        <div className="gh">
          <div className="row">◉ {o.org.toLowerCase().replace(/ /g, "")}/{o.repo}</div>
          <h3>{o.org}</h3>
          <p>{o.merged.length ? <><b>{o.merged.length} PRs merged</b> by @Jay25-Git</> : <>Contributor · PRs by <b>@Jay25-Git</b></>}</p>
          <a className="pr" href={o.url} target="_blank" rel="noreferrer">⇄ View my PRs</a>
        </div>
      );
    }
    case "skill": {
      const s = skills[Number(item.ref)];
      return (
        <div className="sticky skill" style={{ ["--c" as string]: color(s.color) }}>
          <h4>{s.group.toUpperCase()}</h4>
          <ul>{s.items.map((t) => <li key={t}>{t}</li>)}</ul>
        </div>
      );
    }
    case "arena": {
      const k = item.ref as "leetcode" | "codeforces" | "codechef";
      const data = {
        leetcode: { site: "LeetCode", big: "125+", sub: "problems solved", handle: "jay_vishnu205" },
        codeforces: { site: "Codeforces", big: "⚔ Live", sub: "rated contests", handle: "Jay_vishnu" },
        codechef: { site: "CodeChef", big: "★ Live", sub: "rated contests", handle: "j_oncrack" },
      }[k];
      return (
        <a className="arena" href={profile.links[k]} target="_blank" rel="noreferrer">
          <div className="site">{data.site}</div>
          <div className="big">{data.big}</div>
          <div className="sub">{data.sub}</div>
          <span className="handle">@{data.handle} ↗</span>
        </a>
      );
    }
    case "edu": {
      const e = education[Number(item.ref)];
      return (
        <div className="edu">
          <h3>{e.school}</h3>
          <p>{e.detail}</p>
          {e.when && <span className="when">{e.when}</span>}
        </div>
      );
    }
    case "composer":
      return <Composer onPin={onPin} />;
    case "coffee":
      return <div className="coffee" />;
    case "scribble":
      return <div className="scribble">{item.text}</div>;
    default:
      return null;
  }
}

export function clickTarget(item: Item): string | null {
  if (item.kind === "polaroid") return `project:${item.ref}`;
  if (item.kind === "index") return `job:${item.ref}`;
  return null;
}
