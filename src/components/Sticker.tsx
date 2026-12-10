"use client";

import { motion } from "motion/react";
import { useState } from "react";

export type StickerName =
  | "santa"
  | "tree"
  | "gift"
  | "snowman"
  | "deer"
  | "bell"
  | "star"
  | "snowflake"
  | "candy"
  | "sled"
  | "popper"
  | "socks"
  | "cookie"
  | "gloves"
  | "ribbon"
  | "letter";

/**
 * A picture you can grab, throw and spin. Position it with `className` (absolute, left/top);
 * `bounds` is the element it stays inside while dragged.
 */
export default function Sticker({
  name,
  className,
  tilt = 0,
  delay = 0,
  bounds,
}: {
  name: StickerName;
  className?: string;
  tilt?: number;
  delay?: number;
  bounds?: React.RefObject<HTMLElement | null>;
}) {
  const [spins, setSpins] = useState(0);
  return (
    <motion.div
      className={`absolute z-10 cursor-grab touch-none select-none active:cursor-grabbing ${className ?? ""}`}
      initial={{ scale: 0, rotate: tilt - 60 }}
      animate={{ scale: 1, rotate: tilt + spins * 360 }}
      transition={{ type: "spring", stiffness: 240, damping: 16, delay: spins ? 0 : 0.7 + delay }}
      whileHover={{ scale: 1.12 }}
      whileTap={{ scale: 0.9 }}
      whileDrag={{ scale: 1.2, zIndex: 30 }}
      drag
      dragConstraints={bounds}
      dragElastic={0.35}
      dragTransition={{ bounceStiffness: 260, bounceDamping: 14, power: 0.35 }}
      onTap={() => setSpins((n) => n + 1)}
      aria-hidden
    >
      {/* eslint-disable-next-line @next/next/no-img-element -- small local SVGs; nothing for the image optimiser to do */}
      <img src={`/stickers/${name}.svg`} alt="" draggable={false} className="bob h-full w-full" style={{ animationDelay: `${-delay * 3}s` }} />
    </motion.div>
  );
}
