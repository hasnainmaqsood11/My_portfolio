"use client";
import { useRef, useState } from "react";
import Icon from "./Icon";
import { useSite } from "./SiteProvider";
import { site } from "@/data/site";

const check = {
  name: (v) => (v.length < 2 ? "Enter your full name." : ""),
  email: (v) => (!v ? "Enter your email address." : /^[^\s@]+@[^\s@]+\.[^\s@]{2,}$/.test(v) ? "" : "That email address looks incomplete. Example: name@example.com"),
  subject: (v) => (v.length < 3 ? "Add a short subject." : ""),
  message: (v) => (v.length < 10 ? "Write at least a sentence about what you need." : ""),
};
const empty = { name: "", email: "", subject: "", message: "" };

export default function Contact() {
  const { copy } = useSite();
  const [values, setValues] = useState(empty);
  const [errors, setErrors] = useState({});
  const [opened, setOpened] = useState(null);
  const form = useRef(null);

  const change = (e) => {
    const { name, value } = e.target;
    setValues((v) => ({ ...v, [name]: value }));
    if (errors[name]) setErrors((x) => ({ ...x, [name]: check[name](value.trim()) }));
  };
  const blur = (e) => {
    const { name, value } = e.target;
    if (value) setErrors((x) => ({ ...x, [name]: check[name](value.trim()) }));
  };
  const valid = () => {
    const found = Object.fromEntries(Object.entries(check).map(([k, f]) => [k, f(values[k].trim())]));
    setErrors(found);
    const bad = Object.keys(found).find((k) => found[k]);
    if (bad) form.current.elements[bad].focus();
    return !bad;
  };
  const text = () => `${values.message.trim()}\n\n${values.name.trim()}\n${values.email.trim()}`;

  // There is no mail server behind this site, so the visitor's own app sends the message.
  const byEmail = (e) => {
    e.preventDefault();
    if (!valid()) return;
    window.location.href = `mailto:${site.email}?subject=${encodeURIComponent(values.subject.trim())}&body=${encodeURIComponent(text())}`;
    setOpened("email");
  };
  const byWhatsApp = () => {
    if (!valid()) return;
    window.open(`https://wa.me/${site.whatsapp}?text=${encodeURIComponent(`${values.subject.trim()}\n\n${text()}`)}`, "_blank", "noopener,noreferrer");
    setOpened("whatsapp");
  };

  const field = (name, label, props = {}) => {
    const Tag = props.rows ? "textarea" : "input";
    return (
      <div className="field">
        <label htmlFor={`f-${name}`}>{label}</label>
        <Tag id={`f-${name}`} name={name} value={values[name]} onChange={change} onBlur={blur} required
          aria-invalid={errors[name] ? true : undefined} aria-describedby={errors[name] ? `e-${name}` : undefined} {...props} />
        {errors[name] && <p className="field-error" id={`e-${name}`}>{errors[name]}</p>}
      </div>
    );
  };

  return (
    <section className="section" id="contact">
      <div className="wrap contact">
        <div className="contact-copy">
          <h2 data-split>Let's Build Something Amazing</h2>
          <p data-reveal>Have a project, collaboration, or opportunity in mind? Let's connect.</p>
          <ul className="ways">
            <li className="card way" data-reveal data-glow>
              <Icon name="mail" size={24} />
              <div><h3>Email</h3><a href={`mailto:${site.email}`}>{site.email}</a></div>
              <button type="button" className="icon-btn" onClick={() => copy(site.email, "Email address copied")} aria-label="Copy email address"><Icon name="copy" size={18} /></button>
            </li>
            <li className="card way" data-reveal data-glow>
              <Icon name="github" size={24} />
              <div><h3>GitHub</h3><a href={site.github} target="_blank" rel="noopener noreferrer">github.com/{site.githubHandle}</a></div>
            </li>
            <li className="card way" data-reveal data-glow>
              <Icon name="pin" size={24} />
              <div><h3>Location</h3><p>{site.location}</p></div>
            </li>
          </ul>
          <div className="social" data-reveal>
            {site.whatsapp && <a className="btn btn-sm" href={`https://wa.me/${site.whatsapp}`} target="_blank" rel="noopener noreferrer"><Icon name="whatsapp" size={18} />WhatsApp</a>}
            <a className="btn btn-sm" href={site.instagram} target="_blank" rel="noopener noreferrer"><Icon name="instagram" size={18} />Instagram</a>
          </div>
        </div>

        <form className="card contact-form" ref={form} onSubmit={byEmail} noValidate data-reveal="1" aria-label="Contact form">
          <div className="two">
            {field("name", "Full Name", { autoComplete: "name" })}
            {field("email", "Email Address", { type: "email", autoComplete: "email", inputMode: "email" })}
          </div>
          {field("subject", "Subject")}
          {field("message", "Message", { rows: 6 })}
          <div className="actions">
            <button className="btn btn-primary btn-lg" type="submit" data-magnetic><Icon name="send" size={18} />Send Message</button>
            {site.whatsapp && <button className="btn btn-ghost btn-lg" type="button" onClick={byWhatsApp}>Use WhatsApp instead</button>}
          </div>
          <div className="form-note" role="status">
            {!opened && <p>Your email app opens with the message filled in. You press send there.</p>}
            {opened === "whatsapp" && <p>WhatsApp should be open with your message. It goes out when you press send there.</p>}
            {opened === "email" && (
              <p>
                Your email app should be open with the message ready. It goes out when you press send there. Nothing opened?{" "}
                <button type="button" className="text-btn" onClick={() => copy(text(), "Message copied")}>Copy the message</button> and email it to {site.email}.
              </p>
            )}
          </div>
        </form>
      </div>
    </section>
  );
}
