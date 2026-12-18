import { TECH } from "../data";

export default function Tech() {
  return (
    <section id="stack">
      <div className="wrap">
        <div className="eyebrow rv">Technologies &amp; tools</div>
        <h2 className="rv">The <em>toolkit.</em></h2>
        <div className="tc rv">{TECH.map((t) => <span key={t}>{t}</span>)}</div>
      </div>
    </section>
  );
}
