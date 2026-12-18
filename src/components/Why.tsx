import { WHY } from "../data";

export default function Why() {
  return (
    <section id="why" style={{ background: "var(--bg2)" }}>
      <div className="wrap">
        <div className="eyebrow rv">Why work with me</div>
        <h2 className="rv">What makes the work <em>different.</em></h2>
        <div className="wy rv">
          {WHY.map((w, i) => (
            <div key={w.title}><div className="num">0{i + 1}</div><h3>{w.title}</h3><p>{w.text}</p></div>
          ))}
        </div>
      </div>
    </section>
  );
}
