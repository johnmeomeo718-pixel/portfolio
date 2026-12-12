import { useState } from "react";
import { navLinks, profile } from "../data/profile.js";

export default function Navbar({ theme, onToggleTheme }) {
  const [open, setOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 border-b border-line bg-paper/90 backdrop-blur">
      <nav className="mx-auto flex max-w-5xl items-center justify-between px-5 py-3" aria-label="Main">
        <a href="#top" className="font-display text-lg font-bold">
          {profile.firstName}
        </a>

        <ul className="hidden items-center gap-6 md:flex">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} className="text-sm text-muted transition-colors hover:text-ink">
                {label}
              </a>
            </li>
          ))}
          <li>
            <ThemeButton theme={theme} onToggle={onToggleTheme} />
          </li>
        </ul>

        <div className="flex items-center gap-2 md:hidden">
          <ThemeButton theme={theme} onToggle={onToggleTheme} />
          <button
            onClick={() => setOpen((o) => !o)}
            aria-expanded={open}
            aria-controls="mobile-menu"
            aria-label="Toggle menu"
            className="grid h-9 w-9 place-items-center rounded-lg border border-line"
          >
            {open ? "✕" : "☰"}
          </button>
        </div>
      </nav>

      {open && (
        <ul id="mobile-menu" className="border-t border-line px-5 py-2 md:hidden">
          {navLinks.map(({ id, label }) => (
            <li key={id}>
              <a href={`#${id}`} onClick={() => setOpen(false)} className="block py-3 text-base">
                {label}
              </a>
            </li>
          ))}
        </ul>
      )}
    </header>
  );
}

function ThemeButton({ theme, onToggle }) {
  const isDark = theme === "dark";
  return (
    <button
      onClick={onToggle}
      aria-label={isDark ? "Switch to light mode" : "Switch to dark mode"}
      className="grid h-9 w-9 place-items-center rounded-lg border border-line text-base hover:bg-card"
    >
      {isDark ? "☀️" : "🌙"}
    </button>
  );
}
