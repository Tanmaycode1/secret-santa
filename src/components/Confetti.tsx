"use client";

import { motion } from "motion/react";
import { seeded } from "@/lib/random";

const COLORS = ["#ffc933", "#fff4de", "#0a7d4d", "#1c1410", "#ff9bb8", "#8fd3ff"];
const rand = seeded(5);
const PIECES = Array.from({ length: 70 }, (_, i) => {
  const angle = rand() * Math.PI * 2;
  const reach = 22 + rand() * 46;
  return {
    x: Math.cos(angle) * reach,
    y: Math.sin(angle) * reach - 14,
    turn: (rand() - 0.5) * 900,
    size: 8 + rand() * 12,
    color: COLORS[i % COLORS.length],
    round: rand() > 0.6,
    time: 1.1 + rand() * 0.9,
  };
});

/** A burst of paper from the middle of its parent. Mount it to fire it. */
export default function Confetti() {
  return (
    <div className="pointer-events-none absolute inset-0 z-20" aria-hidden>
      {PIECES.map((p, i) => (
        <motion.span
          key={i}
          className="absolute left-1/2 top-1/2 block"
          style={{ width: p.size, height: p.round ? p.size : p.size * 0.55, background: p.color, borderRadius: p.round ? "50%" : 2 }}
          initial={{ x: 0, y: 0, rotate: 0, opacity: 1, scale: 0.4 }}
          animate={{ x: `${p.x}vmin`, y: [`0vmin`, `${p.y}vmin`, `${p.y + 38}vmin`], rotate: p.turn, opacity: [1, 1, 0], scale: 1 }}
          transition={{ duration: p.time, ease: [0.16, 1, 0.3, 1], times: [0, 0.45, 1] }}
        />
      ))}
    </div>
  );
}
