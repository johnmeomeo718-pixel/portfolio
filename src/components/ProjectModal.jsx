import { useEffect, useRef } from "react";

// Interactive feature 2: details modal. Closes with Esc, backdrop click, or the button.
export default function ProjectModal({ project, onClose }) {
  const { title, category, details, tags, repo, live, icon } = project;
  const closeRef = useRef(null);

  useEffect(() => {
    closeRef.current?.focus();
    const onKey = (e) => e.key === "Escape" && onClose();
    document.addEventListener("keydown", onKey);
    const prev = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = prev;
    };
  }, [onClose]);

  return (
    <div
      className="fixed inset-0 z-50 grid place-items-center bg-black/50 p-4"
      onClick={onClose}
      role="presentation"
    >
      <div
        role="dialog"
        aria-modal="true"
        aria-labelledby="modal-title"
        onClick={(e) => e.stopPropagation()}
        className="max-h-[90vh] w-full max-w-lg overflow-y-auto rounded-2xl border border-line bg-card p-6"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <span className="text-3xl" aria-hidden="true">{icon}</span>
            <h3 id="modal-title" className="mt-2 font-display text-2xl font-bold">{title}</h3>
            <p className="text-sm text-muted">{category}</p>
          </div>
          <button
            ref={closeRef}
            onClick={onClose}
            aria-label="Close details"
            className="grid h-9 w-9 shrink-0 place-items-center rounded-lg border border-line"
          >
            ✕
          </button>
        </div>

        <ul className="mt-5 list-disc space-y-2 pl-5 text-sm leading-relaxed">
          {details.map((d) => (
            <li key={d}>{d}</li>
          ))}
        </ul>

        <ul className="mt-5 flex flex-wrap gap-1.5">
          {tags.map((t) => (
            <li key={t} className="rounded bg-paper px-2 py-0.5 text-xs text-muted">{t}</li>
          ))}
        </ul>

        {(repo || live) && (
          <div className="mt-6 flex gap-3">
            {repo && (
              <a href={repo} target="_blank" rel="noreferrer" className="rounded-lg bg-ink px-4 py-2 text-sm font-medium text-paper">
                View code
              </a>
            )}
            {live && (
              <a href={live} target="_blank" rel="noreferrer" className="rounded-lg border border-line px-4 py-2 text-sm font-medium">
                Live demo
              </a>
            )}
          </div>
        )}
      </div>
    </div>
  );
}
