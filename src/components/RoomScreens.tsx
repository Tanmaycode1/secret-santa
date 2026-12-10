"use client";

import { AnimatePresence, motion } from "motion/react";
import { useEffect, useState } from "react";
import { copyText, joinRoom, signIn, toneOf } from "@/lib/client";
import type { PublicMember, RoomAction, RoomView } from "@/lib/types";
import Confetti from "./Confetti";
import { CurtainLink } from "./Curtain";
import DetailsForm from "./DetailsForm";

const MIN_MEMBERS = 3;
const pop = { type: "spring", stiffness: 380, damping: 18 } as const;

type Act = (type: RoomAction) => Promise<void>;

/** Runs a room action and reports a failure in words. */
function useAction(act: Act) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);
  const run = async (type: RoomAction) => {
    setBusy(true);
    setError(null);
    try {
      await act(type);
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't work. Try again.");
    } finally {
      setBusy(false);
    }
  };
  return { busy, error, run };
}

function formatDay(iso: string) {
  return new Date(iso).toLocaleDateString(undefined, { weekday: "short", day: "numeric", month: "long" });
}

function Problem({ children }: { children: React.ReactNode }) {
  return children ? (
    <p role="alert" className="problem mt-4">
      {children}
    </p>
  ) : null;
}

function NameTag({ members, member, note, index }: { members: PublicMember[]; member: PublicMember; note?: string; index: number }) {
  return (
    <motion.li
      layout
      initial={{ scale: 0, rotate: -20 }}
      animate={{ scale: 1, rotate: index % 2 ? 2.5 : -2.5 }}
      whileHover={{ scale: 1.08, rotate: 0 }}
      transition={pop}
      className="tag"
      style={{ "--tone": toneOf(members, member.id) } as React.CSSProperties}
    >
      <span className="truncate">{member.name}</span>
      {note && <span className="text-sm font-semibold opacity-70">{note}</span>}
    </motion.li>
  );
}

type Adopt = (id: { memberId: string; token: string }) => Promise<void>;

/** For someone who already joined and is on a new browser: their phone number gets them back in. */
export function PhoneSignIn({ roomId, onJoined }: { roomId: string; onJoined: Adopt }) {
  const [busy, setBusy] = useState(false);
  const [error, setError] = useState<string | null>(null);

  async function submit(event: React.FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const phone = String(new FormData(event.currentTarget).get("phone") ?? "");
    const digits = phone.replace(/\D/g, "").length;
    if (digits < 7 || digits > 15) return setError("That phone number doesn't look right.");
    setBusy(true);
    setError(null);
    try {
      const { memberId, token } = await signIn(roomId, phone);
      await onJoined({ memberId, token });
    } catch (err) {
      setError(err instanceof Error ? err.message : "That didn't work. Try again.");
      setBusy(false);
    }
  }

  return (
    <form onSubmit={submit} noValidate className="flex w-full flex-col gap-4" onChange={() => error && setError(null)}>
      <div>
        <label className="field-label" htmlFor="signin-phone">
          The phone number you joined with
        </label>
        <input id="signin-phone" name="phone" type="tel" className="field" maxLength={20} autoComplete="tel" placeholder="98765 43210" />
      </div>
      {error && (
        <p role="alert" className="problem self-start">
          {error}
        </p>
      )}
      <button type="submit" className="cta cta-ink w-full" disabled={busy}>
        {busy ? "Finding you…" : "Let me back in"}
      </button>
    </form>
  );
}

export function JoinScreen({ room, onJoined }: { room: RoomView; onJoined: Adopt }) {
  const [returning, setReturning] = useState(false);
  const host = room.members.find((m) => m.isHost);
  return (
    <div className="grid gap-x-16 gap-y-6 lg:grid-cols-[1fr_27rem]">
      <div>
        <h1 className="poster text-[clamp(3rem,8.5vw,7.5rem)]">
          <span className="loud">{host?.name ?? "Someone"}</span> invited you
        </h1>
        <p className="mt-5 text-xl font-bold">
          Budget {room.budget}. Gifts open {formatDay(room.revealAt)}. {room.members.length} in so far.
        </p>
      </div>
      <div className="flex flex-col gap-4">
        {returning ? (
          <PhoneSignIn roomId={room.id} onJoined={onJoined} />
        ) : (
          <DetailsForm
            withRoom={false}
            submitLabel="I'm in"
            busyLabel="Joining…"
            onSubmit={async (d) => {
              const { memberId, token } = await joinRoom(room.id, { name: d.name, address: d.address, phone: d.phone });
              await onJoined({ memberId, token });
            }}
          />
        )}
        <button type="button" className="self-center font-bold underline" onClick={() => setReturning(!returning)}>
          {returning ? "I haven't joined yet" : "Already joined? Use your phone number"}
        </button>
      </div>
    </div>
  );
}

function ShareLink({ quiet }: { quiet: boolean }) {
  const [copied, setCopied] = useState(false);
  const share = async () => {
    const url = window.location.href;
    if (navigator.share) {
      try {
        await navigator.share({ title: "Secret Santa", text: "Join my Secret Santa room", url });
        return;
      } catch {
        // Share sheet dismissed; fall through to copying.
      }
    }
    setCopied(await copyText(url));
    setTimeout(() => setCopied(false), 2200);
  };
  return (
    <button type="button" className={quiet ? "cta cta-plain" : "cta"} onClick={share}>
      {copied ? "Link copied" : "Send the link"}
    </button>
  );
}

export function LobbyScreen({ room, act }: { room: RoomView; act: Act }) {
  const { busy, error, run } = useAction(act);
  const isHost = room.me?.isHost ?? false;
  const short = MIN_MEMBERS - room.members.length;

  return (
    <div className="max-w-[46rem]">
      <h1 className="poster text-[clamp(3.5rem,11vw,9.5rem)]">
        <motion.span key={room.members.length} className="loud inline-block" initial={{ scale: 1.6, rotate: -8 }} animate={{ scale: 1, rotate: 0 }} transition={pop}>
          {room.members.length}
        </motion.span>{" "}
        in the room
      </h1>
      <p className="mt-5 text-xl font-bold">
        Budget {room.budget}. Gifts open {formatDay(room.revealAt)}.
      </p>
      <ul className="mt-7 flex flex-wrap gap-3">
        <AnimatePresence initial={false}>
          {room.members.map((m, i) => (
            <NameTag key={m.id} members={room.members} member={m} index={i} note={m.isHost ? "host" : m.id === room.me?.id ? "you" : undefined} />
          ))}
        </AnimatePresence>
      </ul>
      <div className="mt-9 flex flex-wrap gap-3">
        <ShareLink quiet={isHost && short <= 0} />
        {isHost && (
          <button type="button" className="cta cta-red" disabled={busy || short > 0} onClick={() => run("draw")}>
            {busy ? "Drawing…" : "Draw names"}
          </button>
        )}
      </div>
      <p className="mt-4 text-lg font-semibold">
        {isHost
          ? short > 0
            ? `You need ${short} more to draw.`
            : "Everyone here? Draw."
          : "You're in. The host draws once everyone's here."}
      </p>
      <Problem>{error}</Problem>
    </div>
  );
}

function useCountdown(target: string, serverNow: number) {
  // The server clock decides when the lock lifts; this only keeps the display ticking.
  const [offset] = useState(() => serverNow - Date.now());
  const [now, setNow] = useState(() => Date.now() + offset);
  useEffect(() => {
    const timer = setInterval(() => setNow(Date.now() + offset), 1000);
    return () => clearInterval(timer);
  }, [offset]);
  const left = Math.max(0, new Date(target).getTime() - now);
  const s = Math.floor(left / 1000);
  return { left, parts: [Math.floor(s / 86400), Math.floor(s / 3600) % 24, Math.floor(s / 60) % 60, s % 60] };
}

function Countdown({ parts }: { parts: number[] }) {
  return (
    <div className="flex gap-4" role="timer" aria-label="Time until gifts open">
      {["days", "hrs", "min", "sec"].map((unit, i) => (
        <div key={unit}>
          <div className="poster tabular text-[clamp(2.5rem,6vw,4.5rem)]">{String(parts[i]).padStart(2, "0")}</div>
          <div className="text-sm font-bold uppercase tracking-wide opacity-80">{unit}</div>
        </div>
      ))}
    </div>
  );
}

/** The names flick past for a moment before the draw settles. Shown once per room. */
function Shuffle({ names, onDone }: { names: string[]; onDone: () => void }) {
  const [i, setI] = useState(0);
  useEffect(() => {
    const flick = setInterval(() => setI((n) => n + 1), 90);
    const end = setTimeout(onDone, 2000);
    return () => {
      clearInterval(flick);
      clearTimeout(end);
    };
  }, [onDone]);
  return (
    <div className="grid min-h-[60svh] place-items-center text-center">
      <div>
        <p className="text-xl font-bold">Drawing names</p>
        <p className="poster loud mt-3 text-[clamp(4rem,16vw,13rem)]">{names[i % names.length]}</p>
      </div>
    </div>
  );
}

function GiftTo({ giftTo }: { giftTo: NonNullable<RoomView["giftTo"]> }) {
  const [shown, setShown] = useState(false);
  const [copied, setCopied] = useState(false);
  return (
    <div className="relative w-full max-w-[26rem]">
      <AnimatePresence mode="wait" initial={false}>
        {shown ? (
          <motion.div key="shown" className="card relative" initial={{ rotateY: 90, scale: 0.9 }} animate={{ rotateY: 0, scale: 1, rotate: -1.5 }} transition={pop}>
            <Confetti />
            <p className="field-label">You&apos;re Santa for</p>
            <p className="poster text-[clamp(3rem,9vw,5rem)] text-red">{giftTo.name}</p>
            <p className="mt-4 whitespace-pre-line text-lg font-semibold">{giftTo.address}</p>
            <a href={`tel:${giftTo.phone}`} className="mt-1 block text-lg font-semibold underline">
              {giftTo.phone}
            </a>
            <div className="mt-5 flex flex-wrap gap-2">
              <button
                type="button"
                className="cta cta-sm"
                onClick={async () => {
                  setCopied(await copyText(`${giftTo.name}\n${giftTo.address}\n${giftTo.phone}`));
                  setTimeout(() => setCopied(false), 2200);
                }}
              >
                {copied ? "Copied" : "Copy address"}
              </button>
              <button type="button" className="cta cta-plain cta-sm" onClick={() => setShown(false)}>
                Hide
              </button>
            </div>
          </motion.div>
        ) : (
          <motion.button
            key="hidden"
            type="button"
            className="card flex w-full items-center gap-5 text-left"
            initial={{ rotateY: -90 }}
            animate={{ rotateY: 0, rotate: 1.5 }}
            whileHover={{ scale: 1.04, rotate: -1 }}
            whileTap={{ scale: 0.96 }}
            transition={pop}
            onClick={() => setShown(true)}
          >
            {/* eslint-disable-next-line @next/next/no-img-element -- small local SVG */}
            <img src="/stickers/gift.svg" alt="" className="rattle w-24" />
            <span>
              <span className="poster block text-4xl">Tap to see who you got</span>
              <span className="mt-2 block font-semibold">Nobody looking over your shoulder?</span>
            </span>
          </motion.button>
        )}
      </AnimatePresence>
    </div>
  );
}

export function DrawnScreen({ room, act }: { room: RoomView; act: Act }) {
  const { busy, error, run } = useAction(act);
  const { left, parts } = useCountdown(room.revealAt, room.now);
  const locked = left > 0;
  const isHost = room.me?.isHost ?? false;
  const seenKey = `secret-santa:${room.id}:seen-draw`;
  const [shuffling, setShuffling] = useState(() => {
    try {
      return !localStorage.getItem(seenKey);
    } catch {
      return false;
    }
  });
  const [finish] = useState(() => () => {
    try {
      localStorage.setItem(seenKey, "1");
    } catch {
      // Without storage the shuffle simply plays again next visit.
    }
    setShuffling(false);
  });

  if (shuffling)
    return (
      <Shuffle
        names={room.members.map((m) => m.name)}
        onDone={finish}
      />
    );

  return (
    <div className="max-w-[46rem]">
      <h1 className="poster text-[clamp(3.5rem,11vw,9rem)]">
        Names are <span className="loud">drawn</span>
      </h1>
      <div className="mt-8">
        {room.giftTo ? (
          <GiftTo giftTo={room.giftTo} />
        ) : (
          <p className="text-xl font-bold">You joined after the draw, so you&apos;re watching this round.</p>
        )}
      </div>
      <div className="mt-10">
        <p className="mb-2 text-xl font-bold">{locked ? `Gifts open ${formatDay(room.revealAt)}` : "It's time. Open the gifts."}</p>
        {locked && <Countdown parts={parts} />}
        {isHost ? (
          <button type="button" className="cta mt-6" disabled={busy || locked} onClick={() => run("start")}>
            {busy ? "Starting…" : "Start the reveal"}
          </button>
        ) : (
          !locked && <p className="text-lg font-semibold">Waiting for the host to start.</p>
        )}
        {isHost && locked && <p className="mt-3 font-semibold">Locked until the day.</p>}
        <Problem>{error}</Problem>
      </div>
    </div>
  );
}

function Pairs({ room }: { room: RoomView }) {
  const name = (id: string) => room.members.find((m) => m.id === id)?.name ?? "Someone";
  const pairs = room.reveal?.done ?? [];
  if (pairs.length === 0) return null;
  return (
    <ul className="flex flex-wrap gap-3">
      {pairs.map((pair, i) => (
        <motion.li
          key={pair.recipientId}
          layout
          initial={{ scale: 0, rotate: -15 }}
          animate={{ scale: 1, rotate: i % 2 ? 1.5 : -1.5 }}
          transition={pop}
          className="tag"
          style={{ "--tone": toneOf(room.members, pair.giverId) } as React.CSSProperties}
        >
          {name(pair.giverId)}
          <svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="3" strokeLinecap="round" strokeLinejoin="round" role="img" aria-label="gave to">
            <path d="M5 12h14M13 6l6 6-6 6" />
          </svg>
          {name(pair.recipientId)}
        </motion.li>
      ))}
    </ul>
  );
}

export function RevealScreen({ room, act }: { room: RoomView; act: Act }) {
  const { busy, error, run } = useAction(act);
  const reveal = room.reveal!;
  const current = reveal.current!;
  const name = (id: string) => room.members.find((m) => m.id === id)?.name ?? "Someone";
  const myTurn = room.me?.id === current.recipientId;
  const isHost = room.me?.isHost ?? false;
  const canAct = myTurn || isHost;
  const last = reveal.index + 1 >= reveal.total;

  return (
    <div className="flex flex-col items-center text-center">
      <p className="text-xl font-bold tabular">
        Gift {reveal.index + 1} of {reveal.total}
      </p>
      <AnimatePresence mode="wait">
        <motion.div key={current.recipientId} className="flex w-full flex-col items-center" initial={{ opacity: 0, scale: 0.6, rotate: -6 }} animate={{ opacity: 1, scale: 1, rotate: 0 }} exit={{ opacity: 0, scale: 0.6, rotate: 6 }} transition={pop}>
          <h1 className="poster mt-1 max-w-full break-words text-[clamp(3.5rem,13vw,10rem)]">{myTurn ? "Your turn" : name(current.recipientId)}</h1>

          <div className="relative mt-2 grid h-[34svh] min-h-[13rem] w-full place-items-center">
            <AnimatePresence mode="wait">
              {current.opened && current.giverId ? (
                <motion.div key="from" className="relative" initial={{ scale: 3.2, rotate: 14, opacity: 0 }} animate={{ scale: 1, rotate: -4, opacity: 1 }} transition={{ type: "spring", stiffness: 300, damping: 15 }}>
                  <Confetti />
                  <p className="text-2xl font-bold">{myTurn ? "Your Santa was" : "Their Santa was"}</p>
                  <p className="poster loud text-[clamp(4rem,15vw,11rem)]">{name(current.giverId)}</p>
                </motion.div>
              ) : (
                <motion.div key="gift" exit={{ scale: 1.8, opacity: 0, rotate: 20 }} transition={{ duration: 0.25 }}>
                  {/* eslint-disable-next-line @next/next/no-img-element -- small local SVG */}
                  <img src="/stickers/gift.svg" alt="A wrapped gift" className="rattle h-[30svh] min-h-[11rem]" />
                </motion.div>
              )}
            </AnimatePresence>
          </div>

          <div className="mt-3 min-h-[5.5rem]" aria-live="polite">
            {canAct ? (
              current.opened ? (
                <button type="button" className="cta" disabled={busy} onClick={() => run("next")}>
                  {last ? "Finish" : "Next gift"}
                </button>
              ) : (
                <button type="button" className="cta" disabled={busy} onClick={() => run("open")}>
                  {myTurn ? "Open it" : `Open for ${name(current.recipientId)}`}
                </button>
              )
            ) : (
              !current.opened && <p className="text-xl font-bold">Waiting for {name(current.recipientId)} to open it.</p>
            )}
            {myTurn && !current.opened && <p className="mt-3 font-semibold">Unwrap the real one first.</p>}
          </div>
        </motion.div>
      </AnimatePresence>
      <Problem>{error}</Problem>
      <div className="mt-6">
        <Pairs room={room} />
      </div>
    </div>
  );
}

export function DoneScreen({ room }: { room: RoomView }) {
  return (
    <div className="relative max-w-[46rem]">
      <Confetti />
      <h1 className="poster text-[clamp(3.5rem,11vw,9.5rem)]">
        That&apos;s a <span className="loud">wrap</span>
      </h1>
      <p className="mb-6 mt-5 text-xl font-bold">Merry Christmas. Here&apos;s who had whom.</p>
      <Pairs room={room} />
      <CurtainLink href="/" className="cta cta-ink mt-9">
        Start a new room
      </CurtainLink>
    </div>
  );
}
