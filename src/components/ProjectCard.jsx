export default function ProjectCard({ project, onOpen }) {
  const { title, summary, category, tags, icon } = project;

  return (
    <li>
      <button
        onClick={onOpen}
        className="flex h-full w-full flex-col rounded-xl border border-line bg-card p-5 text-left transition-colors hover:border-ink"
      >
        <div className="mb-4 flex items-center justify-between">
          <span className="text-3xl" aria-hidden="true">{icon}</span>
          <span className="rounded-full border border-line px-3 py-0.5 text-xs text-muted">{category}</span>
        </div>
        <h3 className="font-display text-xl font-bold">{title}</h3>
        <p className="mt-2 flex-1 text-sm leading-relaxed text-muted">{summary}</p>
        <ul className="mt-4 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t} className="rounded bg-paper px-2 py-0.5 text-xs text-muted">
              {t}
            </li>
          ))}
        </ul>
      </button>
    </li>
  );
}
