import { FormEvent, useState } from "react";
import { BUDGETS, CONTACT, PROJECT_TYPES } from "../data";

type Mode = "wa" | "em";

export default function Contact() {
  const [f, setF] = useState({ name: "", email: "", type: PROJECT_TYPES[0], budget: BUDGETS[0], message: "" });
  const [note, setNote] = useState("");
  const set = (k: keyof typeof f) => (e: { target: { value: string } }) => setF({ ...f, [k]: e.target.value });

  const send = (mode: Mode) => {
    if (!f.name.trim() || !/^\S+@\S+\.\S+$/.test(f.email.trim()) || !f.message.trim()) {
      setNote("Please add your name, a valid email and a message.");
      return;
    }
    const body = `Hi Nancy, I’m ${f.name.trim()} (${f.email.trim()}).\nProject type: ${f.type}\nBudget: ${f.budget}\n\n${f.message.trim()}`;
    if (mode === "wa") window.open(`https://wa.me/${CONTACT.wa}?text=${encodeURIComponent(body)}`, "_blank", "noopener");
    else location.href = `mailto:${CONTACT.email}?subject=${encodeURIComponent("New project enquiry — " + f.type)}&body=${encodeURIComponent(body)}`;
    setNote("Thank you! Your message is ready to send in " + (mode === "wa" ? "WhatsApp" : "your email app") + ".");
  };
  const submit = (e: FormEvent) => { e.preventDefault(); send("wa"); };

  return (
    <section id="contact">
      <div className="wrap ct">
        <div>
          <div className="eyebrow rv">Let’s work together</div>
          <h2 className="rv">Have an idea? Let’s make it <em>real.</em></h2>
          <p className="lead rv">Your next digital project starts with one conversation. Tell me what you’re imagining, and let’s build something amazing together.</p>
          <div className="cl rv">
            <a className="btn p mag" href={`https://wa.me/${CONTACT.wa}`} target="_blank" rel="noopener">WhatsApp · {CONTACT.waLabel} <span>↗</span></a>
            <a className="btn mag" href={`mailto:${CONTACT.email}`}>{CONTACT.email} <span>↗</span></a>
          </div>
        </div>
        <form className="rv" noValidate onSubmit={submit}>
          <div className="two">
            <label>Name<input value={f.name} onChange={set("name")} required autoComplete="name" /></label>
            <label>Email<input type="email" value={f.email} onChange={set("email")} required autoComplete="email" /></label>
          </div>
          <div className="two">
            <label>Project type
              <select value={f.type} onChange={set("type")}>{PROJECT_TYPES.map((o) => <option key={o}>{o}</option>)}</select>
            </label>
            <label>Budget
              <select value={f.budget} onChange={set("budget")}>{BUDGETS.map((o) => <option key={o}>{o}</option>)}</select>
            </label>
          </div>
          <label>Message<textarea value={f.message} onChange={set("message")} required /></label>
          <div className="fb">
            <button className="btn p mag" type="button" onClick={() => send("wa")}>Send via WhatsApp</button>
            <button className="btn mag" type="button" onClick={() => send("em")}>Send via Email</button>
          </div>
          <div id="fm" role="status">{note}</div>
        </form>
      </div>
    </section>
  );
}
