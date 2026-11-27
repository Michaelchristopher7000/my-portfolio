import { motion, useMotionValue, useSpring, useTransform } from "motion/react";

import Sticker from "../components/Sticker";
import RevealText from "../components/RevealText";
import FlyingBirds from "../components/FlyingBirds";
import { profile } from "../data/projects";

const intro = [
  "I'm a software developer focused on building thoughtful digital experiences, useful products, and solutions to real-world problems.",
  "I enjoy working across frontend and backend development, turning ideas into functional, thoughtful experiences.",
  "From business platforms to mobile applications, I focus on creating software that is useful, intuitive, and reliable.",
  "Currently studying software engineering, building products, and exploring new possibilities with technology.",
];

export default function Home() {
  // Mouse movement values
  const mouseX = useMotionValue(0);
  const mouseY = useMotionValue(0);

  // Smooth out the movement
  const smoothX = useSpring(mouseX, {
    stiffness: 60,
    damping: 20,
  });

  const smoothY = useSpring(mouseY, {
    stiffness: 60,
    damping: 20,
  });

  // Small image movement based on cursor position
  const moveX = useTransform(smoothX, [-1, 1], ["1.5%", "-1.5%"]);
  const moveY = useTransform(smoothY, [-1, 1], ["1%", "-1%"]);

  // Track cursor inside hero section
  const handleMouseMove = (event) => {
    const rect = event.currentTarget.getBoundingClientRect();

    mouseX.set(((event.clientX - rect.left) / rect.width) * 2 - 1);
    mouseY.set(((event.clientY - rect.top) / rect.height) * 2 - 1);
  };

  // Return image to original position
  const handleMouseLeave = () => {
    mouseX.set(0);
    mouseY.set(0);
  };

  return (
    <main className="overflow-hidden">
      {/* HERO SECTION */}
      <section
        onMouseMove={handleMouseMove}
        onMouseLeave={handleMouseLeave}
        className="relative isolate flex min-h-[620px] h-[90svh] max-h-[1050px] items-end overflow-hidden bg-[#111]"
      >
        {/* Background image with mouse-follow movement */}
        <motion.img
          src="/hero-light.webp"
          alt="A developer working at a wooden desk in a cozy coding workspace"
          initial={{ scale: 1.06, opacity: 0 }}
          animate={{ scale: 1.08, opacity: 1 }}
          style={{
            x: moveX,
            y: moveY,
          }}
          transition={{
            duration: 1.6,
            ease: [0.22, 1, 0.36, 1],
          }}
          fetchPriority="high"
          decoding="async"
          className="absolute inset-0 h-full w-full object-cover object-[center_45%]"
        />

        {/* Cinematic overlays */}
        <div className="absolute inset-0 bg-black/15" />

        <div className="absolute inset-0 bg-gradient-to-b from-black/35 via-transparent to-black/75" />

        <div className="absolute inset-0 bg-gradient-to-r from-black/35 via-transparent to-transparent" />

        {/* Top navigation information */}
        <div className="absolute left-6 right-6 top-7 z-10 flex items-center justify-between md:left-12 md:right-12 md:top-10">
          <div className="flex items-center gap-3">
            <span className="relative flex size-2">
              <span className="absolute inline-flex size-full animate-ping rounded-full bg-emerald-400 opacity-50" />
              <span className="relative inline-flex size-2 rounded-full bg-emerald-400" />
            </span>

            <span className="text-[10px] font-medium uppercase tracking-[0.18em] text-white/85 sm:text-xs">
              Open to opportunities
            </span>
          </div>

          <span className="hidden text-[10px] uppercase tracking-[0.2em] text-white/60 sm:block">
            Independent Developer / 2025
          </span>
        </div>

        {/* Main content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 pb-14 md:px-12 md:pb-20 lg:pb-24">
          <motion.div
            initial={{ opacity: 0, y: 30 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{
              delay: 0.35,
              duration: 0.9,
              ease: [0.22, 1, 0.36, 1],
            }}
            className="max-w-5xl"
          >
            <p className="mb-6 text-[10px] font-semibold uppercase tracking-[0.28em] text-orange-300 sm:text-xs md:text-sm">
              Software Developer <span className="mx-2 text-white/40">/</span>{" "}
              Creative Technologist
            </p>

            {/* Name and sticker */}
            <div className="relative inline-block">
              <h1 className="text-[clamp(4rem,11vw,9.5rem)] font-semibold leading-[0.85] tracking-[-0.085em] text-white">
                {profile.name}
                <span className="text-orange-400">.</span>
              </h1>

              <Sticker>Ideas into reality ✳</Sticker>
            </div>

            <p className="mt-8 max-w-lg text-sm leading-7 text-white/75 sm:text-base md:text-lg md:leading-8">
              I build digital experiences through thoughtful design, clean code,
              and a passion for solving problems.
            </p>

            {/* Actions */}
            <div className="mt-9 flex flex-wrap items-center gap-3 sm:gap-4">
              <a
                href="./Work"
                className="group inline-flex items-center gap-4 rounded-full bg-white px-6 py-3.5 text-xs font-semibold text-black transition-all duration-300 hover:-translate-y-1 hover:bg-orange-400 sm:px-7 sm:py-4 sm:text-sm"
              >
                Explore my work
                <span className="transition-transform duration-300 group-hover:translate-x-1">
                  ↗
                </span>
              </a>

              <a
                href="./About"
                className="inline-flex items-center gap-3 rounded-full border border-white/30 bg-white/5 px-6 py-3.5 text-xs font-medium text-white backdrop-blur-md transition-all duration-300 hover:-translate-y-1 hover:border-white/70 hover:bg-white/10 sm:px-7 sm:py-4 sm:text-sm"
              >
                Get in touch
              </a>
            </div>
          </motion.div>
        </div>

        {/* Scroll indicator */}
        <div className="absolute bottom-14 right-10 z-10 hidden items-center gap-4 lg:flex">
          <span className="text-[9px] uppercase tracking-[0.25em] text-white/60">
            Scroll to discover
          </span>

          <motion.span
            animate={{ scaleY: [0.7, 1, 0.7] }}
            transition={{ duration: 1.8, repeat: Infinity }}
            className="h-12 w-px origin-top bg-orange-400/80"
          />
        </div>

        {/* Bottom fade */}
        <div className="pointer-events-none absolute inset-x-0 bottom-0 h-20 bg-gradient-to-t from-[#111]/30 to-transparent" />
      </section>

      {/* ABOUT SECTION */}
      <section
        id="about"
        className="relative z-10 px-6 pb-28 pt-24 md:px-12 md:pb-40 md:pt-36"
      >
        <div className="mx-auto max-w-7xl">
          {/* Section heading */}
          <div className="mb-16 flex flex-col justify-between gap-6 border-b border-border pb-8 md:flex-row md:items-end">
            <div>
              <p className="mb-4 text-[10px] font-semibold uppercase tracking-[0.25em] text-orange-500 md:text-xs">
                01 / A little about me
              </p>

              <h2 className="text-3xl font-semibold tracking-tight md:text-5xl">
                More than just writing code.
              </h2>
            </div>

            <p className="max-w-xs text-sm leading-6 text-muted-foreground">
              Curious by nature. Driven by ideas. Focused on building things
              that matter.
            </p>
          </div>

          {/* About content */}
          <div className="grid gap-12 lg:grid-cols-[0.7fr_1.3fr] lg:gap-24">
            {/* Profile information */}
            <div className="flex flex-col justify-between gap-10">
              <div>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  Favorite Quote
                </span>

                <div className="mt-3">
                  <icon name="quote" className="text-muted-foreground" />

                  <p className="mt-2 text-xl font-medium leading-relaxed">
                    "It always seems impossible until it's done."
                  </p>

                  <div className="mt-3 flex items-center gap-2">
                    <span className="text-sm text-muted-foreground">
                      — Nelson Mandela
                    </span>
                    <icon name="quote" className="text-muted-foreground" />
                  </div>
                </div>
              </div>

              <div>
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  What I work with
                </span>

                <div className="mt-4 flex flex-wrap gap-2">
                  {[
                    "Frontend",
                    "Backend",
                    "Mobile",
                    "PostgreSQL",
                    "Product Development",
                  ].map((item) => (
                    <span
                      key={item}
                      className="rounded-full border border-border px-4 py-2 text-xs text-muted-foreground transition-colors duration-300 hover:border-orange-500 hover:text-orange-500"
                    >
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="hidden lg:block">
                <span className="text-[10px] uppercase tracking-widest text-muted-foreground">
                  My philosophy
                </span>

                <p className="mt-3 max-w-xs text-2xl font-medium leading-snug tracking-tight">
                  "Build with purpose. Design with intention."
                </p>
              </div>
            </div>

            {/* Scroll reveal with original flying birds */}
            <div className="relative">
              <FlyingBirds />
              <RevealText paragraphs={intro} />
            </div>
          </div>
        </div>
      </section>
    </main>
  );
}
