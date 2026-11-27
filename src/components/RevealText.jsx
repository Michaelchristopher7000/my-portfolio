
import { useRef } from "react";
import {
  motion,
  useScroll,
  useTransform,
  useReducedMotion,
} from "motion/react";

function Word({ children, progress, range, reduce }) {
  const opacity = useTransform(
    progress,
    range,
    [0.18, 1]
  );

  const y = useTransform(
    progress,
    range,
    [8, 0]
  );

  return (
    <motion.span
      aria-hidden="true"
      style={{
        opacity: reduce ? 1 : opacity,
        y: reduce ? 0 : y,
      }}
      className="inline-block"
    >
      {children}
    </motion.span>
  );
}

export default function RevealText({ paragraphs }) {
  const ref = useRef(null);
  const reduce = useReducedMotion();

  const { scrollYProgress } = useScroll({
    target: ref,
    offset: ["start 0.85", "end 0.45"],
  });

  const grouped = paragraphs.map((p) => p.split(" "));
  const total = grouped.flat().length;

  let index = 0;

  return (
    <div
      ref={ref}
      className="space-y-9 text-[1.65rem] font-medium leading-[1.55] tracking-tight md:space-y-12 md:text-4xl md:leading-[1.5] lg:text-[2.8rem]"
    >
      {grouped.map((words, p) => {
        const paragraph = paragraphs[p];

        return (
          <p key={p} aria-label={paragraph}>
            {words.map((word, i) => {
              const start = index / total;
              const end = (index + 1) / total;
              index++;

              return (
                <span key={`${p}-${i}`}>
                  <Word
                    progress={scrollYProgress}
                    range={[start, end]}
                    reduce={reduce}
                  >
                    {word}
                  </Word>{" "}
                </span>
              );
            })}
          </p>
        );
      })}
    </div>
  );
}
