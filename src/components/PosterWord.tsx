"use client";

import { motion } from "motion/react";

/** A word whose letters drop in one by one and jump when you touch them. */
export default function PosterWord({ text, delay = 0, className }: { text: string; delay?: number; className?: string }) {
  return (
    <span className={`inline-flex ${className ?? ""}`} aria-label={text}>
      {[...text].map((letter, i) => (
        <motion.span
          key={i}
          aria-hidden
          className="inline-block cursor-default"
          initial={{ y: "-110%", rotate: i % 2 ? 14 : -14, opacity: 0 }}
          animate={{ y: 0, rotate: 0, opacity: 1 }}
          transition={{ type: "spring", stiffness: 320, damping: 17, delay: 0.55 + delay + i * 0.05 }}
          whileHover={{ y: "-9%", rotate: i % 2 ? 7 : -7, color: "var(--loud)", transition: { type: "spring", stiffness: 500, damping: 12 } }}
          whileTap={{ scale: 0.85 }}
        >
          {letter}
        </motion.span>
      ))}
    </span>
  );
}
