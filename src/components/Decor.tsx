import { seeded } from "@/lib/random";

const rand = seeded(12);
const FLAKES = Array.from({ length: 22 }, () => ({
  left: rand() * 100,
  size: 4 + rand() * 7,
  time: 9 + rand() * 10,
  delay: -rand() * 18,
  drift: (rand() - 0.5) * 80,
}));

/** A light snowfall in the screen's own text colour. */
export function Snow() {
  return (
    <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden>
      {FLAKES.map((f, i) => (
        <span
          key={i}
          className="flake"
          style={
            {
              left: `${f.left}%`,
              width: f.size,
              height: f.size,
              animationDuration: `${f.time}s`,
              animationDelay: `${f.delay}s`,
              "--drift": `${f.drift}px`,
            } as React.CSSProperties
          }
        />
      ))}
    </div>
  );
}

const WORDS = ["Ho ho ho", "Draw names", "Send gifts", "Guess who", "Open on the 25th"];

/** The running band of words along the top of a page. */
export function Marquee({ words = WORDS }: { words?: string[] }) {
  const run = (
    <span>
      {words.map((word) => (
        <span key={word}>
          {word}
          {/* eslint-disable-next-line @next/next/no-img-element -- small local SVG */}
          <img src="/stickers/star.svg" alt="" width={18} height={18} />
        </span>
      ))}
    </span>
  );
  return (
    <div className="marquee" aria-hidden>
      <div>
        {run}
        {run}
        {run}
        {run}
      </div>
    </div>
  );
}
