import { CONTACT, SERVICES } from "../data";
import Logo from "./Logo";

export default function Footer() {
  return (
    <footer>
      <div className="wrap">
        <div className="ft">
          <div>
            <Logo />
            <p style={{ color: "var(--mut)", fontSize: ".93rem", marginTop: 12, maxWidth: "30ch" }}>Web development &amp; digital solutions studio. Domain, hosting, websites, e-commerce, CMS and mobile apps.</p>
          </div>
          <div><h4>Navigate</h4><ul>
            <li><a href="#about">About</a></li><li><a href="#process">Process</a></li><li><a href="#contact">Contact</a></li>
          </ul></div>
          <div><h4>Services</h4><ul>{SERVICES.map((s) => <li key={s.title}><a href="#services">{s.title}</a></li>)}</ul></div>
          <div><h4>Contact</h4><ul>
            <li><a href={`mailto:${CONTACT.email}`}>{CONTACT.email}</a></li>
            <li><a href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener">WhatsApp {CONTACT.waLabel}</a></li>
          </ul></div>
        </div>
        <div className="cp"><span>© 2026 Nancy. All rights reserved.</span><a href="#hero">Back to top ↑</a></div>
      </div>
    </footer>
  );
}
