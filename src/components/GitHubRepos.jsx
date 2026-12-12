import { useState, useEffect } from "react";
import { profile } from "../data/profile.js";

// Bonus: live data from the public GitHub API.
export default function GitHubRepos() {
  const [repos, setRepos] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    const controller = new AbortController();

    async function loadRepos() {
      try {
        const res = await fetch(
          `https://api.github.com/users/${profile.github}/repos?sort=updated&per_page=6`,
          { signal: controller.signal }
        );
        if (!res.ok) throw new Error(`GitHub responded with status ${res.status}`);
        const data = await res.json();
        setRepos(data);
      } catch (err) {
        if (err.name !== "AbortError") {
          setError("Couldn't load repositories right now. Check your connection and refresh.");
        }
      } finally {
        if (!controller.signal.aborted) setLoading(false);
      }
    }

    loadRepos();
    return () => controller.abort();
  }, []);

  return (
    <div className="mt-14">
      <h3 className="mb-4 font-display text-xl font-bold">Latest on GitHub</h3>

      {loading && <p className="text-sm text-muted" role="status">Loading repositories…</p>}

      {error && (
        <p className="rounded-lg border border-line p-4 text-sm text-muted" role="alert">{error}</p>
      )}

      {!loading && !error && repos.length === 0 && (
        <p className="text-sm text-muted">No public repositories yet. Push your first project and it will show up here.</p>
      )}

      {repos.length > 0 && (
        <ul className="grid gap-3 sm:grid-cols-2">
          {repos.map(({ id, name, html_url, description, language }) => (
            <li key={id}>
              <a
                href={html_url}
                target="_blank"
                rel="noreferrer"
                className="block h-full rounded-lg border border-line bg-card p-4 hover:border-ink"
              >
                <p className="font-medium">{name}</p>
                <p className="mt-1 text-sm text-muted">{description || "No description yet."}</p>
                {language && <p className="mt-2 text-xs text-muted">{language}</p>}
              </a>
            </li>
          ))}
        </ul>
      )}
    </div>
  );
}
