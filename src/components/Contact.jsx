import { useState } from "react";
import { profile } from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate({ name, email, message }) {
  const errors = {};
  if (!name.trim()) errors.name = "Enter your name.";
  if (!email.trim()) errors.email = "Enter your email.";
  else if (!emailPattern.test(email)) errors.email = "Use a valid email like name@example.com.";
  if (message.trim().length < 10) errors.message = "Write at least 10 characters.";
  return errors;
}

// Interactive feature 3: controlled contact form with validation.
export default function Contact() {
  const [form, setForm] = useState({ name: "", email: "", message: "" });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const handleChange = (e) => {
    const { name, value } = e.target;
    setForm((f) => ({ ...f, [name]: value }));
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }));
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    const found = validate(form);
    setErrors(found);
    if (Object.keys(found).length > 0) return;

    if (profile.email) {
      const subject = encodeURIComponent(`Portfolio message from ${form.name}`);
      const body = encodeURIComponent(`${form.message}\n\nFrom: ${form.name} (${form.email})`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    }
    setSent(true);
    setForm({ name: "", email: "", message: "" });
  };

  const links = [
    { id: "gh", label: "GitHub", href: `https://github.com/${profile.github}` },
    profile.linkedin && { id: "li", label: "LinkedIn", href: profile.linkedin },
    profile.email && { id: "em", label: profile.email, href: `mailto:${profile.email}` },
  ].filter(Boolean);

  return (
    <section id="contact" className="mx-auto max-w-5xl border-t border-line px-5 py-16">
      <SectionHeading title="Contact" subtitle="Have a question or want to work together? Send a message." />

      <div className="grid gap-10 md:grid-cols-2">
        {sent ? (
          <div className="rounded-xl border border-line bg-card p-6" role="status">
            <p className="font-display text-xl font-bold">Message ready</p>
            <p className="mt-2 text-sm text-muted">
              Your email app should open with the message filled in. Press send there to finish.
            </p>
            <button onClick={() => setSent(false)} className="mt-4 text-sm font-medium underline">
              Write another message
            </button>
          </div>
        ) : (
          <form onSubmit={handleSubmit} noValidate className="space-y-4">
            <Field label="Name" name="name" value={form.name} onChange={handleChange} error={errors.name} />
            <Field label="Email" name="email" type="email" value={form.email} onChange={handleChange} error={errors.email} />
            <Field label="Message" name="message" as="textarea" value={form.message} onChange={handleChange} error={errors.message} />
            <button
              type="submit"
              className="rounded-lg bg-ink px-5 py-3 text-sm font-medium text-paper hover:opacity-85"
            >
              Send message
            </button>
          </form>
        )}

        <ul className="space-y-3 self-start">
          {links.map(({ id, label, href }) => (
            <li key={id}>
              <a
                href={href}
                target={href.startsWith("http") ? "_blank" : undefined}
                rel="noreferrer"
                className="flex items-center justify-between rounded-lg border border-line bg-card px-4 py-3 text-sm hover:border-ink"
              >
                <span>{label}</span>
                <span aria-hidden="true">↗</span>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  );
}

function Field({ label, name, value, onChange, error, type = "text", as = "input" }) {
  const Tag = as;
  const id = `field-${name}`;
  return (
    <div>
      <label htmlFor={id} className="mb-1 block text-sm font-medium">{label}</label>
      <Tag
        id={id}
        name={name}
        type={as === "input" ? type : undefined}
        rows={as === "textarea" ? 5 : undefined}
        value={value}
        onChange={onChange}
        aria-invalid={Boolean(error)}
        aria-describedby={error ? `${id}-error` : undefined}
        className={`w-full rounded-lg border bg-card px-4 py-2.5 text-sm ${error ? "border-red-500" : "border-line"}`}
      />
      {error && <p id={`${id}-error`} className="mt-1 text-sm text-red-600 dark:text-red-400">{error}</p>}
    </div>
  );
}
