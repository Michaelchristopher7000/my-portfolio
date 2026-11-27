
import { motion } from "motion/react";

export default function Sticker({ children }) {
  return (
    <motion.div
      drag
      dragMomentum={false}
      dragElastic={0.05}
      dragConstraints={{
        top: -12,
        right: 12,
        bottom: 12,
        left: -12,
      }}
      whileHover={{
        scale: 1.06,
        rotate: -8,
      }}
      whileDrag={{
        scale: 1.08,
        cursor: "grabbing",
      }}
      initial={{
        opacity: 0,
        scale: 0.7,
        rotate: -20,
      }}
      animate={{
        opacity: 1,
        scale: 1,
        rotate: -12,
      }}
      transition={{
        delay: 0.8,
        duration: 0.6,
        type: "spring",
        stiffness: 180,
      }}
      style={{
        touchAction: "none",
      }}
      className="
        absolute
        -right-5 -top-10
        z-20
        cursor-grab
        select-none
        whitespace-nowrap
        rounded-full
        border border-orange-300/70
        bg-orange-400
        px-4 py-2
        text-[9px]
        font-bold
        uppercase
        tracking-[0.14em]
        text-[#17120e]
        shadow-[0_8px_30px_rgba(249,115,22,0.25)]
        sm:-right-8 sm:-top-8
        sm:px-5 sm:py-2.5
        sm:text-[10px]
      "
    >
      {children}
    </motion.div>
  );
}
