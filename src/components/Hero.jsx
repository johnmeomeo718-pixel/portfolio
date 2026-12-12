import { profile } from "../data/profile.js";
import photo from "../assets/john.jpg";

export default function Hero() {
  return (
    <section
      id="top"
      className="relative overflow-hidden"
      style={{
        background:
          "radial-gradient(60% 55% at 85% 0%, color-mix(in srgb, var(--ink) 9%, transparent), transparent)",
      }}
    >
      <div className="mx-auto grid max-w-5xl items-center gap-10 px-5 pb-20 pt-14 sm:pt-24 md:grid-cols-[1fr_auto]">
        <div>
          <p className="mb-4 text-sm text-muted">
            {profile.role} · {profile.course}
          </p>
          <h1 className="font-display text-5xl font-bold leading-[1.05] sm:text-7xl">
            Hi, I'm {profile.firstName}.
          </h1>
          <p className="mt-6 inline-block max-w-full">
            <span className="box-decoration-clone bg-ink px-2 py-1 font-display text-xl font-medium text-paper sm:text-2xl">
              {profile.tagline}
            </span>
          </p>
          <p className="mt-6 max-w-xl text-lg leading-relaxed text-muted">{profile.intro}</p>

          <div className="mt-8 flex flex-wrap gap-3">
            <a href="#projects" className="rounded-lg bg-ink px-5 py-3 text-sm font-medium text-paper transition-opacity hover:opacity-85">
              See my projects
            </a>
            <a href="#contact" className="rounded-lg border border-line px-5 py-3 text-sm font-medium hover:bg-card">
              Get in touch
            </a>
          </div>
        </div>

        <img
          src={photo}
          alt={`Portrait of ${profile.name}`}
          width="384"
          height="512"
          className="h-72 w-56 rounded-2xl border border-line object-cover grayscale md:h-96 md:w-72"
        />
      </div>
    </section>
  );
}
