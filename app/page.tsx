import Board from "@/components/Board";
import { profile, projects, experience } from "@/data/content";

export default function Home() {
  return (
    <main>
      <Board />
      {/* Plain-text copy for search engines and screen readers */}
      <section className="sr-only">
        <h1>{profile.name} — {profile.title}</h1>
        <p>{profile.tagline}</p>
        <h2>Projects</h2>
        <ul>{projects.map((p) => <li key={p.id}>{p.name}: {p.blurb}</li>)}</ul>
        <h2>Experience</h2>
        <ul>{experience.map((j) => <li key={j.id}>{j.role}, {j.org} ({j.when})</li>)}</ul>
        <p>Contact: {profile.email}</p>
      </section>
    </main>
  );
}
