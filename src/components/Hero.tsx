import { useEffect } from "react";
import { MARQUEE } from "../data";

export default function Hero() {
  useEffect(() => {
    if (matchMedia("(prefers-reduced-motion:reduce)").matches) return;
    const orbs = document.querySelectorAll<HTMLElement>(".orb");
    const on = () => orbs.forEach((o, i) => { o.style.translate = `0 ${scrollY * (i ? -0.12 : 0.2)}px`; });
    addEventListener("scroll", on, { passive: true });
    return () => removeEventListener("scroll", on);
  }, []);

  return (
    <>
      <section id="hero">
        <div className="orb o1" /><div className="orb o2" /><div className="grid" />
        <div className="wrap hero-in">
          <div>
            <h1>
              <span className="ln"><span>We turn</span></span>
              <span className="ln"><span className="grad">ideas into</span></span>
              <span className="ln"><span>digital</span></span>
              <span className="ln"><span>experiences.</span></span>
            </h1>
            <p className="lead rv">From stunning websites to powerful e-commerce platforms and custom applications, we build digital solutions that help businesses grow, connect, and stand out.</p>
            <div className="cta rv">
              <a className="btn p mag" href="#contact" data-c="Hi">Let’s Build Something →</a>
              <a className="btn mag" href="#services">Explore Our Services</a>
            </div>
          </div>
          <div className="stage" aria-hidden="true">
            <div className="sh cube" data-d={30}>{[0, 1, 2, 3, 4, 5].map((i) => <div key={i} />)}</div>
            <div className="sh" data-d={-40} style={{ inset: 0 }}>
              <div className="fl f1">
                <div className="dots"><i /><i /><i /></div>
                <div className="bar a" /><div className="bar b" /><div className="bar c" />
              </div>
            </div>
            <div className="sh" data-d={55} style={{ inset: 0 }}>
              <div className="fl f2">
                <div className="bar a" style={{ width: "100%" }} /><div className="bar b" />
                <div className="bar" /><div className="bar c" /><div className="bar b" />
              </div>
            </div>
            <div className="sh" data-d={-60} style={{ inset: 0 }}>
              <div className="fl f3">
                <div className="chart">
                  {[40, 70, 55, 95, 65].map((h, i) => <i key={i} style={{ height: h + "%" }} />)}
                </div>
              </div>
            </div>
          </div>
        </div>
        <div className="scroll">Scroll ↓</div>
      </section>
      <div className="mq" aria-hidden="true">
        <div>{Array(4).fill(MARQUEE).flat().map((x, i) => <span key={i}>{x} ✦</span>)}</div>
      </div>
    </>
  );
}
