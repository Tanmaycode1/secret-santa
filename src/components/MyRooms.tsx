"use client";

import { AnimatePresence, motion } from "motion/react";
import { useMemo, useRef, useState, useSyncExternalStore } from "react";
import { findMyRooms, myRooms, type FoundRoom } from "@/lib/client";
import { CurtainLink } from "./Curtain";
import { Marquee, Snow } from "./Decor";
import PosterWord from "./PosterWord";
import Sticker from "./Sticker";

const never = () => () => undefined;

const STATUS: Record<FoundRoom["status"], string> = {
  lobby: "Waiting for friends",
  drawn: "Names are drawn",
  revealing: "Opening gifts now",
  done: "All opened",
};

const CARD_TONES = ["#ffffff", "#ff9bb8", "#8fd3ff", "#8ee6b0", "#ffad66", "#d4b3ff"];

interface Card {
  id: string;
  title: string;
  detail: string;
}

function toCard(room: FoundRoom): Card {
  const day = new Date(room.revealAt).toLocaleDateString(undefined, { day: "numeric", month: "short" });
  return {
    id: room.roomId,
    title: room.isHost ? "Your room" : `${room.host}'s room`,
    detail: `${room.people} ${room.people === 1 ? "person" : "people"} · opens ${day} · ${STATUS[room.status]}`,
  };
}

/** Type your number, get every room you are in. */
export default function MyRooms() {
  const stage = useRef<HTMLDivElement>(null);
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const [found, setFound] = useState<Card[] | null>(null);
  // Rooms this browser already knows, shown before any number is typed.
  const known = useSyncExternalStore(never, myRooms, () => "[]");
  const local = useMemo(
    () => (JSON.parse(known) as { id: string; label: string }[]).map((r) => ({ id: r.id, title: r.label, detail: `Code ${r.id}` })),
    [known],
  );
  const cards = found ?? local;

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phone = String(new FormData(event.currentTarget).get("phone") ?? "");
    const digits = phone.replace(/\D/g, "").length;
    if (digits < 7 || digits > 15) return setError("That phone number doesn't look right.");
    setBusy(true);
    setError(null);
    try {
      const rooms = await findMyRooms(phone);
      setFound(rooms.map(toCard));
      if (!rooms.length) setError("No rooms joined with that number.");
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't work. Try again.");
    } finally {
      setBusy(false);
    }
  }

  return (
    <div ref={stage} className="screen flex flex-col" data-tone="yellow">
      <Snow />
      <Marquee words={["Your rooms", "Type your number", "Pick a room", "Keep it secret"]} />
      <Sticker bounds={stage} name="letter" tilt={-10} className="bottom-[6%] left-[7%] w-[20vmin] max-lg:hidden" />
      <Sticker bounds={stage} name="bell" tilt={12} delay={0.1} className="bottom-[30%] left-[24%] w-[11vmin] max-lg:hidden" />
      <main className="relative z-20 mx-auto w-full max-w-[76rem] flex-1 px-5 pb-14 pt-5 sm:px-10">
        <div className="flex items-center justify-between gap-4">
          <CurtainLink href="/?new" className="poster inline-block text-2xl">
            Secret <span className="loud">Santa</span>
          </CurtainLink>
          <CurtainLink href="/?new" className="cta cta-plain cta-sm">
            Home
          </CurtainLink>
        </div>
        <div className="mt-6 grid gap-x-16 gap-y-8 lg:mt-9 lg:grid-cols-[1fr_30rem]">
          <div>
            <h1 className="poster text-[clamp(3.5rem,10vw,8.5rem)]">
              <PosterWord text="Your" /> <PosterWord text="rooms" delay={0.15} className="loud" />
            </h1>
            <form onSubmit={submit} noValidate className="mt-6 flex max-w-[26rem] flex-col gap-4" onChange={() => error && setError(null)}>
              <div>
                <label className="field-label" htmlFor="my-phone">
                  The phone number you joined with
                </label>
                <input id="my-phone" name="phone" type="tel" className="field" maxLength={20} autoComplete="tel" placeholder="98765 43210" />
              </div>
              {error && (
                <p role="alert" className="problem self-start">
                  {error}
                </p>
              )}
              <button type="submit" className="cta cta-ink w-full" disabled={busy}>
                {busy ? "Looking…" : "Show my rooms"}
              </button>
            </form>
          </div>
          <ul className="flex flex-col gap-4 lg:pt-3">
            <AnimatePresence mode="popLayout">
              {cards.map((card, i) => (
                <motion.li
                  key={`${found ? "found" : "known"}-${card.id}`}
                  initial={{ opacity: 0, scale: 0.4, rotate: i % 2 ? 10 : -10, y: 60 }}
                  animate={{ opacity: 1, scale: 1, rotate: i % 2 ? 1.2 : -1.2, y: 0 }}
                  exit={{ opacity: 0, scale: 0.6 }}
                  whileHover={{ scale: 1.04, rotate: 0 }}
                  transition={{ type: "spring", stiffness: 320, damping: 20, delay: i * 0.09 }}
                >
                  <CurtainLink href={`/r/${card.id}`} className="card flex items-center justify-between gap-4 !py-5">
                    <span className="min-w-0">
                      <span className="poster block truncate text-4xl">{card.title}</span>
                      <span className="mt-2 block font-bold">{card.detail}</span>
                    </span>
                    <span className="tag shrink-0" style={{ "--tone": CARD_TONES[i % CARD_TONES.length] } as React.CSSProperties}>
                      Open
                    </span>
                  </CurtainLink>
                </motion.li>
              ))}
            </AnimatePresence>
            {cards.length === 0 && !found && <li className="text-xl font-bold">Rooms you are in show up here.</li>}
          </ul>
        </div>
      </main>
    </div>
  );
}
