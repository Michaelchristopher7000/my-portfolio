
import { Link, useParams, Navigate } from "react-router-dom";
import { projects } from "../data/projects";

export default function ProjectDetails() {
  const { slug } = useParams();

  const project = projects.find((item) => item.slug === slug);

  if (!project) {
    return <Navigate to="/work" replace />;
  }

  const currentIndex = projects.findIndex(
    (item) => item.slug === project.slug
  );

  const nextProject =
    projects.length > 1
      ? projects[(currentIndex + 1) % projects.length]
      : null;

  return (
    <main className="min-h-screen bg-background text-foreground">

      {/* BACK NAVIGATION */}
      <div className="fixed left-0 right-0 top-0 z-40 px-6 py-5 md:px-12">
        <Link
          to="/work"
          className="inline-flex items-center gap-2 rounded-full border border-foreground/10 bg-background/80 px-4 py-2 text-sm backdrop-blur-xl transition-colors hover:bg-surface-inset"
        >
          <span>←</span>
          Back
        </Link>
      </div>

      {/* PROJECT INTRODUCTION */}
      <section className="px-6 pb-16 pt-32 md:px-12 md:pb-24 md:pt-40">
        <div className="mx-auto grid max-w-7xl gap-12 md:grid-cols-2 md:gap-20">

          <div>
            <p className="mb-6 text-xs uppercase tracking-[0.3em] text-foreground/40">
              {project.category} <span className="mx-2">/</span> {project.year}
            </p>

            <h1 className="max-w-2xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-7xl">
              {project.title}
              <span className="text-foreground/35">.</span>
            </h1>

            <div className="mt-8 flex flex-wrap gap-3">
              <span className="rounded-full border border-foreground/10 px-4 py-2 text-xs text-foreground/60">
                {project.status}
              </span>

              <span className="rounded-full border border-foreground/10 px-4 py-2 text-xs text-foreground/60">
                {project.year}
              </span>
            </div>
          </div>

          <div className="flex flex-col justify-end">
            <p className="text-base leading-relaxed text-foreground/65 md:text-lg">
              {project.overview}
            </p>

            {/* PROJECT INFORMATION */}
            <div className="mt-10 grid grid-cols-2 gap-x-6 gap-y-8 border-t border-foreground/15 pt-7">

              <div>
                <span className="text-xs uppercase tracking-widest text-foreground/40">
                  Role
                </span>
                <p className="mt-2 text-sm font-medium">
                  {project.role}
                </p>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-foreground/40">
                  Duration
                </span>
                <p className="mt-2 text-sm font-medium">
                  {project.duration}
                </p>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-foreground/40">
                  Category
                </span>
                <p className="mt-2 text-sm font-medium">
                  {project.category}
                </p>
              </div>

              <div>
                <span className="text-xs uppercase tracking-widest text-foreground/40">
                  Status
                </span>
                <p className="mt-2 text-sm font-medium">
                  {project.status}
                </p>
              </div>

            </div>

            {/* PROJECT LINKS */}
            <div className="mt-9 flex flex-wrap gap-3">

              {project.liveUrl && (
                <a
                  href={project.liveUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full bg-foreground px-5 py-3 text-sm font-medium text-background transition-opacity hover:opacity-75"
                >
                  Visit live website
                  <span>↗</span>
                </a>
              )}

              {project.githubUrl && (
                <a
                  href={project.githubUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-full border border-foreground/15 px-5 py-3 text-sm transition-colors hover:bg-surface-inset"
                >
                  View source code
                  <span>↗</span>
                </a>
              )}

            </div>
          </div>
        </div>
      </section>

      {/* MAIN PROJECT IMAGE */}
      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative aspect-[16/9] overflow-hidden rounded-2xl border border-foreground/10 bg-surface-inset">

            <img
              src={project.image}
              alt={`${project.title} preview`}
              className="h-full w-full object-contain"
              onError={(e) => {
                e.currentTarget.style.display = "none";
              }}
            />

          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}
      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-7xl border-t border-foreground/15 pt-10">

          <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-foreground/40">
                Built with
              </p>

              <h2 className="text-2xl font-semibold tracking-tight md:text-3xl">
                Tools & technologies
              </h2>
            </div>

            <span className="text-xs text-foreground/40">
              {project.technologies.length} technologies
            </span>
          </div>

          <div className="flex flex-wrap gap-3">
            {project.technologies.map((tech) => (
              <div
                key={tech.name}
                className="flex items-center gap-3 rounded-xl border border-foreground/10 px-4 py-3 transition-colors hover:bg-surface-inset"
              >
                <img
                  src={tech.image}
                  alt={tech.name}
                  className="h-6 w-6 object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <span className="text-sm font-medium">
                  {tech.name}
                </span>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* CASE STUDY CONTENT */}
      {project.sections.map((section, index) => (
        <section
          key={section.title}
          className="px-6 pb-24 md:px-12"
        >
          <div className="mx-auto max-w-7xl">

            <div className="max-w-2xl">
              <p className="mb-4 text-xs uppercase tracking-[0.3em] text-foreground/40">
                0{index + 1} / Project details
              </p>

              <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
                {section.title}
              </h2>

              <p className="mt-5 text-base leading-relaxed text-foreground/60 md:text-lg">
                {section.text}
              </p>
            </div>

            {section.image && (
              <div className="mt-10 overflow-hidden rounded-2xl border border-foreground/10 bg-surface-inset">
                <img
                  src={section.image}
                  alt={`${project.title} - ${section.title}`}
                  loading="lazy"
                  className="h-auto w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.parentElement.style.display = "none";
                  }}
                />
              </div>
            )}

          </div>
        </section>
      ))}

      {/* NEXT PROJECT */}
      {nextProject && (
        <section className="px-6 pb-32 pt-10 md:px-12">
          <div className="mx-auto max-w-7xl border-t border-foreground/15 pt-10">

            <p className="mb-7 text-xs uppercase tracking-[0.3em] text-foreground/40">
              Up next
            </p>

            <Link
              to={`/work/${nextProject.slug}`}
              className="group block"
            >
              <div className="relative aspect-[16/7] overflow-hidden rounded-2xl border border-foreground/10 bg-surface-inset">

                <img
                  src={nextProject.image}
                  alt={nextProject.title}
                  className="h-full w-full object-contain"
                  onError={(e) => {
                    e.currentTarget.style.display = "none";
                  }}
                />

                <div className="absolute inset-0 bg-black/45 transition-colors group-hover:bg-black/55" />

                <div className="absolute bottom-6 left-6 right-6 text-white md:bottom-12 md:left-12">

                  <p className="mb-3 text-xs uppercase tracking-[0.3em] text-white/60">
                    {nextProject.category}
                  </p>

                  <h2 className="text-3xl font-semibold md:text-5xl">
                    {nextProject.title}
                    <span className="ml-3 text-white/50 transition-transform group-hover:translate-x-2">
                      ↗
                    </span>
                  </h2>

                </div>
              </div>
            </Link>

          </div>
        </section>
      )}

    </main>
  );
}
