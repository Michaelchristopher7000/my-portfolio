
import { useEffect, useState } from "react";
import { motion } from "motion/react";

function Bird({ delay = 0, direction = 1, size = 38 }) {
  return (
    <motion.svg
      viewBox="0 0 60 45"
      width={size}
      className="absolute text-orange-500"
      initial={{ x: direction > 0 ? "-10vw" : "110vw", opacity: 0 }}
      animate={{
        x: direction > 0 ? "110vw" : "-10vw",
        y: [0, -25, 5, -18, 0],
        opacity: [0, 1, 1, 1, 0],
      }}
      transition={{
        duration: 11,
        delay,
        repeat: Infinity,
        ease: "linear",
      }}
    >
      <path
        d="M30 24 C20 9 10 8 3 10 C12 18 18 25 30 27 C42 25 48 18 57 10 C50 8 40 9 30 24Z"
        fill="currentColor"
      />
      <path d="M30 24 L30 35" stroke="currentColor" strokeWidth="2" />
    </motion.svg>
  );
}

export default function HunterScene() {
  const [shooting, setShooting] = useState(false);

  useEffect(() => {
    let timeout;

    const interval = setInterval(() => {
      setShooting(true);

      timeout = setTimeout(() => {
        setShooting(false);
      }, 350);
    }, 5000);

    return () => {
      clearInterval(interval);
      clearTimeout(timeout);
    };
  }, []);

  return (
    <div className="pointer-events-none absolute inset-0 z-20 overflow-hidden" aria-hidden="true">

      {/* Flying birds */}
      <Bird delay={0} direction={1} size={42} />
      <Bird delay={4} direction={-1} size={32} />
      <Bird delay={7} direction={1} size={25} />

      {/* Tree and hunter */}
      <motion.div
        className="absolute bottom-0 left-0 w-[260px] md:w-[380px]"
        animate={{ y: [0, -2, 0] }}
        transition={{ duration: 3, repeat: Infinity, ease: "easeInOut" }}
      >
        <svg viewBox="0 0 380 300" className="w-full overflow-visible">

          {/* Tree branch */}
          <path
            d="M-20 275 Q90 220 180 240 Q260 260 390 175"
            stroke="#704326"
            strokeWidth="35"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M-20 263 Q90 208 180 228 Q260 248 390 163"
            stroke="#A66A38"
            strokeWidth="5"
            strokeLinecap="round"
            fill="none"
          />

          {/* Leaves */}
          <g fill="#557B38">
            <ellipse cx="65" cy="210" rx="27" ry="12" transform="rotate(-35 65 210)" />
            <ellipse cx="30" cy="225" rx="24" ry="11" transform="rotate(25 30 225)" />
            <ellipse cx="340" cy="155" rx="26" ry="12" transform="rotate(-35 340 155)" />
            <ellipse cx="370" cy="180" rx="22" ry="10" transform="rotate(25 370 180)" />
          </g>

          {/* Hunter's legs */}
          <path
            d="M145 190 Q120 220 160 238 L210 235"
            stroke="#38452F"
            strokeWidth="28"
            strokeLinecap="round"
            fill="none"
          />

          <path
            d="M190 185 Q215 210 190 237 L240 245"
            stroke="#38452F"
            strokeWidth="27"
            strokeLinecap="round"
            fill="none"
          />

          {/* Boots */}
          <path
            d="M195 232 L240 242 Q253 248 245 260 L185 255Z"
            fill="#A65D28"
          />

          <path
            d="M155 230 L180 240 L175 260 L130 255Z"
            fill="#A65D28"
          />

          {/* Body */}
          <path
            d="M130 105 Q175 85 205 125 L215 195 Q175 210 130 185Z"
            fill="#B96A2C"
            stroke="#57351E"
            strokeWidth="4"
          />

          {/* Backpack */}
          <path
            d="M115 120 Q90 125 100 175 L130 185 L145 125Z"
            fill="#52613B"
            stroke="#38452F"
            strokeWidth="4"
          />

          {/* Neck */}
          <rect x="157" y="85" width="25" height="30" rx="8" fill="#A9653D" />

          {/* Face */}
          <ellipse cx="168" cy="73" rx="35" ry="39" fill="#9D5935" />

          {/* Hair */}
          <path
            d="M135 70 Q125 30 165 28 Q205 25 204 65 L190 48 Q165 60 135 70"
            fill="#30251D"
          />

          {/* Hat */}
          <path
            d="M125 45 Q160 8 203 40 L211 52 L120 58Z"
            fill="#8B6635"
            stroke="#523A22"
            strokeWidth="4"
          />
          <path
            d="M115 55 Q165 48 220 59"
            stroke="#523A22"
            strokeWidth="8"
            strokeLinecap="round"
          />

          {/* Face details */}
          <ellipse cx="155" cy="75" rx="4" ry="5" fill="#201B17" />
          <ellipse cx="181" cy="75" rx="4" ry="5" fill="#201B17" />
          <path d="M157 96 Q169 102 181 94" stroke="#42261C" strokeWidth="3" fill="none" />

          {/* Arms */}
          <path
            d="M135 120 Q165 145 205 120"
            stroke="#B96A2C"
            strokeWidth="18"
            strokeLinecap="round"
            fill="none"
          />

          {/* Rifle */}
          <g transform="rotate(-4 220 116)">
            <rect x="180" y="108" width="130" height="9" rx="3" fill="#493325" />
            <rect x="205" y="100" width="85" height="5" rx="2" fill="#777" />
            <rect x="300" y="110" width="55" height="4" fill="#333" />
            <rect x="220" y="117" width="9" height="22" rx="2" fill="#65452C" />
          </g>

          {/* Shooting flash */}
          {shooting && (
            <motion.g
              initial={{ opacity: 0, scale: 0.4 }}
              animate={{ opacity: [1, 0], scale: [1, 1.8] }}
              transition={{ duration: 0.3 }}
              style={{ transformOrigin: "355px 110px" }}
            >
              <path
                d="M355 110 L380 94 L370 110 L390 116 L366 123Z"
                fill="#FDBA3B"
              />
              <circle cx="360" cy="110" r="12" fill="#FFF1A8" />
            </motion.g>
          )}

        </svg>

        {/* Smoke */}
        {shooting && (
          <motion.div
            initial={{ opacity: 0, scale: 0.3, x: 0, y: 0 }}
            animate={{ opacity: [0.7, 0], scale: [0.5, 2], x: 35, y: -25 }}
            transition={{ duration: 1 }}
            className="absolute right-[-15px] top-[35%] size-10 rounded-full bg-gray-400/50 blur-md"
          />
        )}
      </motion.div>

    </div>
  );
}
