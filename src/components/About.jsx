import { facts, skills } from "../data/profile.js";
import SectionHeading from "./SectionHeading.jsx";

export default function About() {
  return (
    <section id="about" className="mx-auto max-w-5xl border-t border-line px-5 py-16">
      <SectionHeading title="About me" />

      <div className="grid gap-10 md:grid-cols-2">
        <div>
          <p className="leading-relaxed">
            I'm a 2nd year Information Technology student focused on web design. I like making
            interfaces that look clean and are easy to use, figuring out what's broken, and
            helping people with tech problems.
          </p>
          <dl className="mt-6 divide-y divide-line border-y border-line">
            {facts.map(({ id, label, value }) => (
              <Fact key={id} label={label} value={value} />
            ))}
          </dl>
        </div>

        <div>
          <h3 className="mb-4 font-display text-xl font-bold">Skills</h3>
          <div className="space-y-5">
            {skills.map(({ id, group, items }) => (
              <SkillGroup key={id} group={group} items={items} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

function Fact({ label, value }) {
  return (
    <div className="flex justify-between gap-4 py-3 text-sm">
      <dt className="text-muted">{label}</dt>
      <dd className="text-right font-medium">{value}</dd>
    </div>
  );
}

function SkillGroup({ group, items }) {
  return (
    <div>
      <p className="mb-2 text-sm text-muted">{group}</p>
      <ul className="flex flex-wrap gap-2">
        {items.map((item) => (
          <li key={item} className="rounded-md border border-line bg-card px-3 py-1.5 text-sm">
            {item}
          </li>
        ))}
      </ul>
    </div>
  );
}
