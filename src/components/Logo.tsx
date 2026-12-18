export function LogoDefs() {
  return (
    <svg width="0" height="0" style={{ position: "absolute" }} aria-hidden="true">
      <defs>
        <linearGradient id="lg" x1="0" y1="0" x2="1" y2="1">
          <stop offset="0" stopColor="#8b6cff" />
          <stop offset="1" stopColor="#b6ff3c" />
        </linearGradient>
      </defs>
    </svg>
  );
}

export default function Logo() {
  return (
    <a href="#hero" className="logo" aria-label="Nancy, back to top">
      <svg className="lm" viewBox="0 0 48 48" aria-hidden="true">
        <circle cx="24" cy="24" r="22.5" fill="#0b0b14" stroke="url(#lg)" strokeWidth="2.5" />
        <path d="M16 33V15l16 18V15" fill="none" stroke="url(#lg)" strokeWidth="4.4" strokeLinecap="round" strokeLinejoin="round" />
        <circle cx="38" cy="35" r="2.4" fill="#b6ff3c" />
      </svg>
      <span className="lt">ancy<i>.</i></span>
    </a>
  );
}
