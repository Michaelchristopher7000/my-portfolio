import { Link } from "react-router-dom";
import { projects } from "../data/projects";

export default function Work() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* INTRO */}
      <section className="px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-foreground/40">
            Selected work — 2025 / 2026
          </p>

          <h1 className="max-w-5xl text-6xl font-semibold leading-[1.05] tracking-tight md:text-8xl">
            Ideas turned
            <br />
            into <span className="text-foreground/40">reality.</span>
          </h1>

          <div className="mt-12 flex flex-col justify-between gap-6 border-t border-foreground/15 pt-6 md:flex-row md:items-end">
            <p className="max-w-xl text-base leading-relaxed text-foreground/60 md:text-lg">
              A collection of projects, experiments and digital products I've
              worked on while exploring software engineering.
            </p>

            <span className="text-sm text-foreground/40">
              {projects.length} projects
            </span>
          </div>
        </div>
      </section>

      {/* PROJECTS */}
      <section className="px-6 pb-32 md:px-12">
        <div className="mx-auto grid max-w-7xl gap-x-7 gap-y-16 md:grid-cols-2">
          {projects.map((project) => (
            <article key={project.slug} className="group">
              {/* CLICKABLE PROJECT IMAGE */}
              <Link
                to={`/work/${project.slug}`}
                className="relative block aspect-[4/3] overflow-hidden rounded-2xl border border-foreground/10 bg-surface-inset"
              >
                <img
                  src={project.image}
                  alt={project.title}
                  loading="lazy"
                  className="h-full w-full object-contain transition-transform duration-500 group-hover:scale-[1.02]"
                />

                <div className="absolute inset-0 bg-gradient-to-t from-black/30 via-transparent to-transparent pointer-events-none" />

                <span className="absolute left-5 top-5 rounded-full border border-white/20 bg-black/30 px-3 py-1.5 text-xs text-white backdrop-blur-md">
                  {project.category}
                </span>

                <span className="absolute bottom-5 right-5 text-xs text-white/70">
                  {project.id} / 0{projects.length}
                </span>
              </Link>

              {/* PROJECT DETAILS */}
              <div className="mt-5">
                <div className="flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs uppercase tracking-[0.2em] text-foreground/40">
                    {project.year}
                  </p>

                  <span className="text-xs text-foreground/40">
                    {project.status}
                  </span>
                </div>

                <Link to={`/work/${project.slug}`} className="inline-block">
                  <h2 className="mt-3 text-2xl font-semibold tracking-tight transition-opacity group-hover:opacity-60 md:text-3xl">
                    {project.title}
                    <span className="ml-2 text-foreground/30">↗</span>
                  </h2>
                </Link>

                <p className="mt-3 max-w-xl text-sm leading-relaxed text-foreground/55">
                  {project.description}
                </p>

                {/* TECHNOLOGY LOGOS */}
                <div className="mt-5 flex flex-wrap items-center gap-4">
                  {project.technologies.map((tech) => (
                    <div
                      key={tech.name}
                      title={tech.name}
                      className="flex items-center gap-2"
                    >
                      <img
                        src={tech.image}
                        alt={tech.name}
                        loading="lazy"
                        className="h-5 w-5 object-contain"
                        onError={(e) => {
                          e.currentTarget.style.display = "none";
                        }}
                      />

                      <span className="text-xs text-foreground/50">
                        {tech.name}
                      </span>
                    </div>
                  ))}
                </div>

                {/* LINKS */}
                <div className="mt-6 flex flex-wrap gap-5 border-t border-foreground/10 pt-5">
                  <Link
                    to={`/work/${project.slug}`}
                    className="inline-flex items-center gap-2 text-sm font-medium transition-opacity hover:opacity-50"
                  >
                    View case study
                    <span>↗</span>
                  </Link>

                  {project.liveUrl && (
                    <a
                      href={project.liveUrl}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="inline-flex items-center gap-2 text-sm text-foreground/55 transition-colors hover:text-foreground"
                    >
                      Visit live website
                      <span>↗</span>
                    </a>
                  )}
                </div>
              </div>
            </article>
          ))}
        </div>
      </section>
    </main>
  );
}
