
import { motion } from "motion/react";

function Bird({ className = "", direction = "down", delay = 0 }) {
  const isDown = direction === "down";

  return (
    <motion.svg
      viewBox="0 0 80 55"
      fill="none"
      className={`absolute ${className}`}
      initial={{ opacity: 0 }}
      animate={{
        x: isDown ? [0, -50, -100] : [0, 50, 100],
        y: isDown ? [0, 180, 360] : [0, -180, -360],
        rotate: isDown ? [0, 15, 30] : [0, -15, -30],
        opacity: [0, 1, 0],
      }}
      transition={{
        duration: isDown ? 12 : 14,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
      aria-hidden="true"
    >
      {/* Left wing */}
      <motion.path
        d="M40 28 C29 14 15 8 3 5 C13 18 20 27 40 30"
        fill="#F97316"
        animate={{ d: [
          "M40 28 C29 14 15 8 3 5 C13 18 20 27 40 30",
          "M40 28 C27 24 14 22 3 23 C15 32 25 32 40 30",
          "M40 28 C29 14 15 8 3 5 C13 18 20 27 40 30",
        ]}}
        transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
      />

      {/* Right wing */}
      <motion.path
        d="M40 28 C51 14 65 8 77 5 C67 18 60 27 40 30"
        fill="#F97316"
        animate={{ d: [
          "M40 28 C51 14 65 8 77 5 C67 18 60 27 40 30",
          "M40 28 C53 24 66 22 77 23 C65 32 55 32 40 30",
          "M40 28 C51 14 65 8 77 5 C67 18 60 27 40 30",
        ]}}
        transition={{ duration: 0.65, repeat: Infinity, ease: "easeInOut" }}
      />
    </motion.svg>
  );
}

export default function FlyingBirds() {
  return (
    <div
      className="pointer-events-none absolute inset-0 z-20 overflow-hidden"
      aria-hidden="true"
    >
      <Bird
        direction="down"
        delay={0}
        className="right-[12%] top-0 w-16 md:w-24"
      />

      <Bird
        direction="up"
        delay={2}
        className="bottom-0 left-[8%] w-20 md:w-28"
      />

      <Bird
        direction="down"
        delay={5}
        className="right-[38%] top-10 w-12 md:w-16"
      />
    </div>
  );
}
