import { useState, useMemo } from "react";
import { projects, categories } from "../data/projects.js";
import SectionHeading from "./SectionHeading.jsx";
import ProjectCard from "./ProjectCard.jsx";
import ProjectModal from "./ProjectModal.jsx";
import GitHubRepos from "./GitHubRepos.jsx";

export default function Projects() {
  const [category, setCategory] = useState("All");
  const [query, setQuery] = useState("");
  const [selected, setSelected] = useState(null);

  // Interactive feature 1: filter + search. useMemo only recalculates when inputs change.
  const visible = useMemo(() => {
    const q = query.trim().toLowerCase();
    return projects.filter((p) => {
      const inCategory = category === "All" || p.category === category;
      const matches =
        !q ||
        p.title.toLowerCase().includes(q) ||
        p.summary.toLowerCase().includes(q) ||
        p.tags.some((t) => t.toLowerCase().includes(q));
      return inCategory && matches;
    });
  }, [category, query]);

  return (
    <section id="projects" className="mx-auto max-w-5xl border-t border-line px-5 py-16">
      <SectionHeading title="Projects" subtitle="Things I've designed and built for class. Tap a card for details." />

      <div className="mb-6 flex flex-col gap-3 sm:flex-row sm:items-center sm:justify-between">
        <div className="flex flex-wrap gap-2" role="group" aria-label="Filter by category">
          {categories.map((c) => (
            <button
              key={c}
              onClick={() => setCategory(c)}
              aria-pressed={category === c}
              className={`rounded-full border px-4 py-1.5 text-sm transition-colors ${
                category === c
                  ? "border-ink bg-ink text-paper"
                  : "border-line text-muted hover:text-ink"
              }`}
            >
              {c}
            </button>
          ))}
        </div>
        <input
          type="search"
          value={query}
          onChange={(e) => setQuery(e.target.value)}
          placeholder="Search by name or tech"
          aria-label="Search projects"
          className="w-full rounded-lg border border-line bg-card px-4 py-2 text-sm sm:w-64"
        />
      </div>

      {visible.length > 0 ? (
        <ul className="grid gap-5 sm:grid-cols-2">
          {visible.map((p) => (
            <ProjectCard key={p.id} project={p} onOpen={() => setSelected(p)} />
          ))}
        </ul>
      ) : (
        <p className="rounded-lg border border-dashed border-line p-8 text-center text-muted">
          No projects match that search. Try another word or choose "All".
        </p>
      )}

      <GitHubRepos />

      {selected && <ProjectModal project={selected} onClose={() => setSelected(null)} />}
    </section>
  );
}
