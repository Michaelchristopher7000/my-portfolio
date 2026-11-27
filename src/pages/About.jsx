const focusAreas = [
  {
    number: "01",
    title: "Frontend Development",
    description:
      "Building clean, responsive interfaces with React, JavaScript and modern web technologies.",
  },
  {
    number: "02",
    title: "Backend Development",
    description:
      "Working with APIs, databases, authentication and the logic behind digital products.",
  },
  {
    number: "03",
    title: "Product Thinking",
    description:
      "Turning ideas into useful digital experiences through problem-solving and experimentation.",
  },
];

const skillGroups = [
  {
    title: "Languages",
    description: "The foundations I use to build software.",
    skills: [
      { name: "JavaScript", icon: "javascript/javascript-original.svg" },
      { name: "PHP", icon: "php/php-original.svg" },
      { name: "Java", icon: "java/java-original.svg" },
      { name: "HTML5", icon: "html5/html5-original.svg" },
      { name: "CSS3", icon: "css3/css3-original.svg" },
    ],
  },
  {
    title: "Frontend Development",
    description: "Creating responsive and interactive user experiences.",
    skills: [
      { name: "React", icon: "react/react-original.svg" },
      { name: "React Native", icon: "react/react-original.svg" },
      { name: "Tailwind CSS", icon: "tailwindcss/tailwindcss-original.svg" },
      { name: "Bootstrap", icon: "bootstrap/bootstrap-original.svg" },
      { name: "Vite", icon: "vitejs/vitejs-original.svg" },
    ],
  },
  {
    title: "Backend Development",
    description: "Building application logic, APIs and server-side systems.",
    skills: [
      { name: "Laravel", icon: "laravel/laravel-original.svg" },
      { name: "Node.js", icon: "nodejs/nodejs-original.svg" },
      { name: "Express.js", icon: "express/express-original.svg" },
    ],
  },
  {
    title: "Databases & Services",
    description: "Managing application data and connecting services.",
    skills: [
      { name: "PostgreSQL", icon: "postgresql/postgresql-original.svg" },
      { name: "MySQL", icon: "mysql/mysql-original.svg" },
      { name: "Supabase", icon: "supabase/supabase-original.svg" },
    ],
  },
  {
    title: "Developer Tools",
    description: "Tools I use throughout the development process.",
    skills: [
      { name: "Git", icon: "git/git-original.svg" },
      { name: "GitHub", icon: "github/github-original.svg" },
      { name: "Postman", icon: "postman/postman-original.svg" },
    ],
  },
];

const capabilities = [
  "Responsive Web Design",
  "Frontend Development",
  "Backend Development",
  "REST API Development & Integration",
  "Database Design & Management",
  "Authentication & Authorization",
  "CRUD Operations",
  "Full-stack Application Development",
  "Third-party API Integration",
  "Mobile App Development",
  "Debugging & Troubleshooting",
  "Version Control",
  "Web Application Deployment",
  "Component-based Architecture",
  "UI Implementation",
  "AI API Integration",
];

export default function About() {
  return (
    <main className="min-h-screen bg-background text-foreground">
      {/* INTRO */}
      <section className="px-6 pt-32 pb-20 md:px-12 md:pt-40">
        <div className="mx-auto max-w-7xl">
          <p className="mb-6 text-xs uppercase tracking-[0.3em] text-foreground/50">
            A little about me — 01
          </p>

          <h1 className="max-w-5xl text-5xl font-semibold leading-[1.05] tracking-tight md:text-8xl">
            The person
            <br />
            behind the
            <span className="text-foreground/40"> code.</span>
          </h1>

          <div className="mt-14 grid gap-10 md:grid-cols-2 md:items-end">
            <p className="max-w-xl text-lg leading-relaxed text-foreground/70 md:text-xl">
              I'm Michael Christopher Nnazuo, a software engineering student and
              developer interested in building digital products that solve real
              problems. I enjoy working across the frontend and backend,
              bringing ideas from concept to reality.
            </p>

            <div className="flex flex-col gap-3 border-l border-foreground/20 pl-5 md:ml-auto md:w-72">
              <span className="text-xs uppercase tracking-widest text-foreground/40">
                Currently focused on
              </span>
              <p className="text-sm">Software Engineering</p>
              <p className="text-sm">Full-stack Development</p>
              <p className="text-sm">Building meaningful products</p>
            </div>
          </div>
        </div>
      </section>

      {/* PERSONAL VISUAL */}
      <section className="px-6 pb-24 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="relative min-h-[350px] overflow-hidden rounded-3xl border border-foreground/10 bg-neutral-900 md:min-h-[520px]">
            <img
              src="/images/michael.jpg"
              alt="Michael"
              className="absolute inset-0 h-full w-full object-cover object-center"
            />

            {/* Dark overlay */}
            <div className="absolute inset-0 bg-black/20" />

            <div className="absolute bottom-8 left-8 z-10">
              <p className="text-xs uppercase tracking-[0.3em] text-white/70">
                A face behind the work
              </p>
              <h2 className="mt-3 text-5xl font-semibold tracking-tight text-white md:text-7xl">
                Michael<span className="text-white/50">.</span>
              </h2>
            </div>

            <span className="absolute bottom-8 right-8 z-10 text-xs text-white/70">
              2026
            </span>
          </div>
        </div>
      </section>

      {/* WHAT I DO */}
      <section className="px-6 pb-28 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-12 flex items-end justify-between">
            <div>
              <p className="mb-3 text-xs uppercase tracking-[0.3em] text-foreground/40">
                02 / What I do
              </p>
              <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
                Areas of focus.
              </h2>
            </div>
            <span className="hidden text-sm text-foreground/40 md:block">
              Skills & interests
            </span>
          </div>

          <div className="border-t border-foreground/15">
            {focusAreas.map((area) => (
              <div
                key={area.number}
                className="group grid gap-4 border-b border-foreground/15 py-8 transition-colors md:grid-cols-[80px_1fr_1fr] md:items-center md:py-10"
              >
                <span className="text-sm text-foreground/40">
                  {area.number}
                </span>

                <h3 className="text-2xl font-medium tracking-tight transition-transform duration-300 group-hover:translate-x-2 md:text-3xl">
                  {area.title}
                </h3>

                <p className="max-w-md text-sm leading-relaxed text-foreground/55">
                  {area.description}
                </p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* TECHNOLOGIES */}

      {/* MY TOOLBOX */}
      <section className="px-6 pb-32 md:px-12">
        <div className="mx-auto max-w-7xl">
          <div className="mb-14">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-foreground/40">
              03 / My toolbox
            </p>

            <h2 className="text-4xl font-semibold tracking-tight md:text-6xl">
              Built with curiosity.
            </h2>

            <p className="mt-5 max-w-xl text-sm leading-relaxed text-foreground/55 md:text-base">
              A growing collection of technologies, tools and skills I use to
              turn ideas into functional digital products.
            </p>
          </div>

          {/* TECHNOLOGY GROUPS */}
          <div className="space-y-12">
            {skillGroups.map((group, index) => (
              <div
                key={group.title}
                className="border-t border-foreground/15 pt-7"
              >
                <div className="mb-7 flex flex-col gap-2 md:flex-row md:items-end md:justify-between">
                  <div>
                    <span className="mb-2 block text-xs text-foreground/35">
                      0{index + 1}
                    </span>

                    <h3 className="text-2xl font-medium tracking-tight md:text-3xl">
                      {group.title}
                    </h3>
                  </div>

                  <p className="text-sm text-foreground/45">
                    {group.description}
                  </p>
                </div>

                <div className="grid grid-cols-2 gap-3 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5">
                  {group.skills.map((skill) => (
                    <div
                      key={skill.name}
                      className="group flex items-center gap-3 rounded-xl border border-foreground/10 p-4 transition-all duration-300 hover:-translate-y-1 hover:border-foreground/30 hover:bg-surface-inset"
                    >
                      <img
                        src={`https://cdn.jsdelivr.net/gh/devicons/devicon@latest/icons/${skill.icon}`}
                        alt={skill.name}
                        loading="lazy"
                        className="h-8 w-8 object-contain transition-transform duration-300 group-hover:scale-110"
                      />

                      <span className="text-sm font-medium">{skill.name}</span>
                    </div>
                  ))}
                </div>
              </div>
            ))}
          </div>

          {/* WHAT I CAN DO */}
          <div className="mt-24 rounded-3xl bg-surface-inset p-7 md:p-12">
            <p className="mb-4 text-xs uppercase tracking-[0.3em] text-foreground/40">
              Beyond the tools
            </p>

            <h3 className="max-w-2xl text-3xl font-semibold tracking-tight md:text-5xl">
              More than knowing the syntax.
            </h3>

            <p className="mb-10 mt-5 max-w-xl text-sm leading-relaxed text-foreground/55 md:text-base">
              Software development is about solving problems. These are some of
              the areas I explore and work with.
            </p>

            <div className="flex flex-wrap gap-3">
              {capabilities.map((capability) => (
                <span
                  key={capability}
                  className="rounded-full border border-foreground/15 px-4 py-3 text-sm transition-all duration-300 hover:bg-foreground hover:text-background"
                >
                  {capability}
                </span>
              ))}
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
