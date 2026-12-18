import { PROCESS } from "../data";

export default function Process() {
  return (
    <section id="process">
      <div className="wrap">
        <div className="eyebrow rv">Process</div>
        <h2 className="rv">From first call to <em>live.</em></h2>
        <div className="pr" style={{ marginTop: 36 }}>
          {PROCESS.map((p, i) => (
            <div key={p.title} className="st rv" data-n={i + 1} style={{ transitionDelay: i * 0.12 + "s" }}>
              <h3>{p.title}</h3><p>{p.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
