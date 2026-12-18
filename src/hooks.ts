import { useEffect, useState } from "react";

const reduced = () => matchMedia("(prefers-reduced-motion:reduce)").matches;

/** Adds the "in" class to .rv / .pr elements as they scroll into view. */
export function useReveal() {
  useEffect(() => {
    const io = new IntersectionObserver((entries) => entries.forEach((e) => {
      if (e.isIntersecting) { e.target.classList.add("in"); io.unobserve(e.target); }
    }), { threshold: 0.15 });
    document.querySelectorAll(".rv,.pr").forEach((el) => io.observe(el));
    return () => io.disconnect();
  }, []);
}

/** Light by default; remembers the visitor's choice. */
export function useTheme() {
  const [dark, setDark] = useState(() => {
    try { return localStorage.getItem("th") === "dark"; } catch { return false; }
  });
  useEffect(() => {
    document.documentElement.dataset.theme = dark ? "dark" : "light";
    try { localStorage.setItem("th", dark ? "dark" : "light"); } catch { /* storage unavailable */ }
  }, [dark]);
  return { dark, toggle: () => setDark((d) => !d) };
}

/** Custom cursor, hero parallax, card glow and magnetic buttons (desktop only). */
export function usePointer() {
  useEffect(() => {
    if (!matchMedia("(pointer:fine)").matches || reduced()) return;
    document.body.classList.add("fine");
    const cur = document.getElementById("cur")!;
    const dot = document.getElementById("dot")!;
    let x = 0, y = 0, cx = 0, cy = 0, raf = 0;
    let magnet: HTMLElement | null = null;

    const move = (e: MouseEvent) => {
      x = e.clientX; y = e.clientY;
      dot.style.transform = `translate(${x}px,${y}px)`;
      const nx = x / innerWidth - 0.5, ny = y / innerHeight - 0.5;
      document.querySelectorAll<HTMLElement>(".sh").forEach((s) => {
        const k = Number(s.dataset.d);
        s.style.translate = `${nx * k}px ${ny * k}px`;
      });
      const t = e.target as HTMLElement;
      const card = t.closest<HTMLElement>(".card");
      if (card) {
        const r = card.getBoundingClientRect();
        card.style.setProperty("--mx", x - r.left + "px");
        card.style.setProperty("--my", y - r.top + "px");
      }
      const m = t.closest<HTMLElement>(".mag");
      if (magnet && magnet !== m) magnet.style.transform = "";
      magnet = m;
      if (m) {
        const r = m.getBoundingClientRect();
        m.style.transform = `translate(${(x - r.left - r.width / 2) * 0.25}px,${(y - r.top - r.height / 2) * 0.35}px)`;
      }
    };
    const over = (e: MouseEvent) => {
      const t = e.target as HTMLElement;
      const link = t.closest<HTMLElement>("a,button,.tc span");
      cur.className = link ? "link" : t.closest("input,textarea,select") ? "text" : "";
      cur.textContent = link?.dataset.c ?? "";
    };
    const loop = () => {
      cx += (x - cx) * 0.18; cy += (y - cy) * 0.18;
      cur.style.transform = `translate(${cx}px,${cy}px)`;
      raf = requestAnimationFrame(loop);
    };
    addEventListener("mousemove", move);
    addEventListener("mouseover", over);
    raf = requestAnimationFrame(loop);
    return () => {
      removeEventListener("mousemove", move);
      removeEventListener("mouseover", over);
      cancelAnimationFrame(raf);
      document.body.classList.remove("fine");
    };
  }, []);
}
