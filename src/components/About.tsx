import { HIGHLIGHTS } from "../data";

export default function About() {
  return (
    <section id="about">
      <div className="wrap">
        <div className="ab">
          <div>
            <div className="eyebrow rv">About</div>
            <h2 className="rv">More than code. I build <em>digital experiences.</em></h2>
          </div>
          <div className="rv">
            <p>I’m Nancy, a Software Engineer and Full-Stack Developer passionate about transforming ideas into functional, beautiful, and user-friendly digital experiences.</p>
            <p>With over 3 years of professional experience, I work on building modern websites, e-commerce platforms, custom CMS solutions, and mobile applications.</p>
            <p>I combine creative design with technical expertise to deliver solutions that are not only visually impressive but also responsive, scalable, and easy to manage.</p>
            <p>From the first idea to the final launch, I focus on every detail to make sure each project delivers real value.</p>
          </div>
        </div>
        <div className="hl">
          {HIGHLIGHTS.map(([icon, label]) => <div key={label}><b>{icon}</b>{label}</div>)}
        </div>
      </div>
    </section>
  );
}
