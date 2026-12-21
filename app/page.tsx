import Site from "@/components/Site";
import { profile, projects, experience } from "@/data/content";

export default function Home() {
  return (
    <>
      <Site />
      {/* Plain-text summary for search engines */}
      <section className="sr-only">
        <h1>{profile.name} — {profile.title}</h1>
        <p>{profile.tagline}</p>
        <ul>{projects.map((p) => <li key={p.id}>{p.name}: {p.blurb}</li>)}</ul>
        <ul>{experience.map((j) => <li key={j.id}>{j.role}, {j.org} ({j.when})</li>)}</ul>
      </section>
    </>
  );
}
