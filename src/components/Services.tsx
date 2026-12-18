import { SERVICES } from "../data";

export default function Services() {
  return (
    <section id="services">
      <div className="wrap">
        <div className="eyebrow rv">Services</div>
        <h2 className="rv">Your complete <em>digital presence.</em></h2>
        <p className="lead rv" style={{ marginBottom: 34 }}>Domain to deployment, design to development. One person, one conversation, everything handled.</p>
        <div className="sv">
          {SERVICES.map((s, i) => (
            <article key={s.title} className="card rv" style={{ transitionDelay: (i % 3) * 0.1 + "s" }}>
              <div className="num">0{i + 1}</div>
              <svg className="ic" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.5"
                strokeLinecap="round" strokeLinejoin="round" aria-hidden="true"><path d={s.icon} /></svg>
              <h3>{s.title}</h3>
              <ul>{s.items.map((x) => <li key={x}>{x}</li>)}</ul>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
