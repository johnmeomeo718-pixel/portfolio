import { certificates } from "../data/certificates.js";
import SectionHeading from "./SectionHeading.jsx";

export default function Certificates() {
  return (
    <section id="certificates" className="mx-auto max-w-5xl border-t border-line px-5 py-16">
      <SectionHeading title="Certificates" subtitle="Courses I completed on LinkedIn Learning. Open one to see the full certificate." />

      <ul className="grid gap-4 sm:grid-cols-2">
        {certificates.map((c) => (
          <CertificateCard key={c.id} cert={c} />
        ))}
      </ul>
    </section>
  );
}

function CertificateCard({ cert }) {
  const { title, issuer, date, duration, skills, file } = cert;
  return (
    <li>
      <a
        href={`${import.meta.env.BASE_URL}certificates/${file}`}
        target="_blank"
        rel="noreferrer"
        className="flex h-full flex-col rounded-xl border border-line bg-card p-5 transition-colors hover:border-ink"
      >
        <p className="text-xs text-muted">{issuer}</p>
        <h3 className="mt-1 font-display text-lg font-bold leading-snug">{title}</h3>
        <p className="mt-2 flex-1 text-sm text-muted">
          {date} · {duration}
        </p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {skills.map((s) => (
            <li key={s} className="rounded bg-paper px-2 py-0.5 text-xs text-muted">{s}</li>
          ))}
        </ul>
      </a>
    </li>
  );
}
