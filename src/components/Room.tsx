"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRef } from "react";
import { useRoom } from "@/lib/client";
import { CurtainLink } from "./Curtain";
import { Marquee, Snow } from "./Decor";
import PosterWord from "./PosterWord";
import { DoneScreen, DrawnScreen, JoinScreen, LobbyScreen, PhoneSignIn, RevealScreen } from "./RoomScreens";
import Sticker, { type StickerName } from "./Sticker";

type Tone = "red" | "green" | "cream" | "yellow";
type Placed = { name: StickerName; tilt: number; className: string };

const STEPS = ["Friends join", "Host draws names", "You send a gift", "Open them together"];

/** Where the room is in the game, so nobody has to ask what happens next. */
function Steps({ current }: { current: number }) {
  return (
    <ol className="flex flex-col gap-3">
      {STEPS.map((step, i) => (
        <motion.li
          key={step}
          className="flex items-baseline gap-4"
          initial={{ opacity: 0, x: 40 }}
          animate={{ opacity: i === current ? 1 : 0.55, x: 0 }}
          transition={{ type: "spring", stiffness: 260, damping: 22, delay: 0.25 + i * 0.07 }}
        >
          <span className={`poster tabular text-6xl ${i === current ? "loud" : ""}`}>{i + 1}</span>
          <span className={`poster text-3xl ${i === current ? "loud" : ""}`}>{step}</span>
        </motion.li>
      ))}
    </ol>
  );
}

// Stickers for each screen: a row along the bottom on a phone, a cluster on the right on a laptop.
const STICKERS: Record<string, Placed[]> = {
  join: [
    { name: "santa", tilt: -8, className: "bottom-[2%] right-[6%] w-[30vmin] lg:left-[9%] lg:right-auto lg:bottom-[5%] lg:w-[34vmin]" },
    { name: "tree", tilt: 9, className: "bottom-[3%] left-[6%] w-[24vmin] lg:left-[31%] lg:bottom-[7%] lg:w-[24vmin]" },
    { name: "bell", tilt: 14, className: "bottom-[8%] left-[40%] w-[15vmin] lg:left-[27%] lg:bottom-[36%] lg:w-[11vmin]" },
  ],
  lobby: [
    { name: "santa", tilt: 8, className: "bottom-[2%] right-[5%] w-[32vmin] lg:bottom-[4%] lg:right-[4%] lg:w-[30vmin]" },
    { name: "letter", tilt: -10, className: "bottom-[6%] left-[8%] w-[20vmin] lg:left-auto lg:right-[25%] lg:bottom-[8%] lg:w-[15vmin]" },
    { name: "gloves", tilt: 12, className: "bottom-[4%] left-[38%] w-[17vmin] lg:left-auto lg:right-[37%] lg:bottom-[5%] lg:w-[12vmin]" },
  ],
  drawn: [
    { name: "tree", tilt: 6, className: "bottom-[2%] right-[5%] w-[32vmin] lg:bottom-[3%] lg:right-[5%] lg:w-[32vmin]" },
    { name: "gift", tilt: -12, className: "bottom-[3%] left-[8%] w-[22vmin] lg:left-auto lg:right-[25%] lg:bottom-[4%] lg:w-[17vmin]" },
    { name: "socks", tilt: -14, className: "bottom-[6%] left-[40%] w-[15vmin] lg:left-auto lg:right-[38%] lg:bottom-[7%] lg:w-[11vmin]" },
  ],
  done: [
    { name: "popper", tilt: -8, className: "bottom-[3%] right-[6%] w-[30vmin] lg:bottom-[8%] lg:right-[8%] lg:w-[30vmin]" },
    { name: "cookie", tilt: 12, className: "bottom-[5%] left-[8%] w-[20vmin] lg:left-auto lg:right-[34%] lg:top-[16%] lg:bottom-auto lg:w-[14vmin]" },
    { name: "santa", tilt: -6, className: "bottom-[3%] left-[38%] w-[22vmin] lg:left-auto lg:right-[30%] lg:bottom-[10%] lg:w-[20vmin]" },
  ],
  loading: [{ name: "gift", tilt: -8, className: "left-[30%] top-[34%] w-[40vmin] lg:left-[40%] lg:top-[30%] lg:w-[36vmin]" }],
  lost: [
    { name: "snowman", tilt: -8, className: "bottom-[4%] right-[6%] w-[34vmin] lg:bottom-[10%] lg:right-[12%] lg:w-[40vmin]" },
    { name: "sled", tilt: 12, className: "bottom-[6%] left-[8%] w-[26vmin] lg:left-auto lg:right-[42%] lg:bottom-[12%] lg:w-[20vmin]" },
    { name: "snowflake", tilt: 20, className: "right-[10%] top-[18%] w-[14vmin] lg:right-[40%] lg:top-[20%] lg:w-[11vmin]" },
    { name: "deer", tilt: 6, className: "left-[40%] bottom-[20%] w-[18vmin] lg:left-auto lg:right-[6%] lg:top-[16%] lg:bottom-auto lg:w-[18vmin]" },
  ],
};

function Notice({ words, children }: { words: [string, string]; children: React.ReactNode }) {
  return (
    <div>
      <h1 className="poster text-[clamp(3.75rem,13vw,11rem)]">
        <PosterWord text={words[0]} /> <br />
        <PosterWord text={words[1]} delay={0.2} className="loud" />
      </h1>
      <div className="mt-6 max-w-[28rem] text-2xl font-bold leading-snug">{children}</div>
    </div>
  );
}

export default function Room({ roomId }: { roomId: string }) {
  const { room, error, missing, act, adopt } = useRoom(roomId);
  const stage = useRef<HTMLDivElement>(null);

  let key: string;
  let tone: Tone = "cream";
  let step = -1;
  let band: string[] | undefined;
  let screen: React.ReactNode;
  if (missing) {
    key = "missing";
    tone = "green";
    band = ["Wrong chimney", "No room at this address", "Check the link"];
    screen = (
      <Notice words={["Wrong", "chimney"]}>
        <p>That link doesn&apos;t lead to a room. Ask your host to send it again.</p>
        <CurtainLink href="/?new" className="cta mt-7">
          Start your own room
        </CurtainLink>
      </Notice>
    );
  } else if (!room) {
    key = "loading";
    screen = <p className="poster text-5xl">{error ?? "Opening the room…"}</p>;
  } else if (room.status === "revealing") {
    key = "revealing";
    tone = "red";
    screen = <RevealScreen room={room} act={act} />;
  } else if (room.status === "done") {
    key = "done";
    tone = "yellow";
    screen = <DoneScreen room={room} />;
  } else if (!room.me && room.status === "lobby") {
    key = "join";
    tone = "yellow";
    step = 0;
    screen = <JoinScreen room={room} onJoined={adopt} />;
  } else if (!room.me) {
    key = "closed";
    tone = "green";
    band = ["Names are drawn", "This round is full", "Catch the next one"];
    screen = (
      <Notice words={["Too", "late"]}>
        <p>Names are already drawn here. Joined earlier? Your phone number gets you back in.</p>
        <div className="mt-6 text-[1.0625rem] font-medium">
          <PhoneSignIn roomId={room.id} onJoined={adopt} />
        </div>
        <CurtainLink href="/?new" className="mt-5 inline-block text-lg font-bold underline">
          Start your own room
        </CurtainLink>
      </Notice>
    );
  } else if (room.status === "lobby") {
    key = "lobby";
    step = 0;
    screen = <LobbyScreen room={room} act={act} />;
  } else {
    key = "drawn";
    tone = "green";
    step = 2;
    screen = <DrawnScreen room={room} act={act} />;
  }

  if (room && !band) {
    const day = new Date(room.revealAt).toLocaleDateString(undefined, { day: "numeric", month: "long" });
    band = [`Code ${room.id}`, `Budget ${room.budget}`, `Gifts open ${day}`, `${room.members.length} in the room`, "Keep it secret"];
  }
  const showSteps = step >= 0 && key !== "join";
  const stickers = STICKERS[key === "missing" || key === "closed" ? "lost" : key] ?? [];

  return (
    <div ref={stage} className="screen flex flex-col" data-tone={tone}>
      <Snow />
      {band && <Marquee key={band.join()} words={band} />}
      {stickers.map((s, i) => (
        <Sticker key={`${key}-${s.name}`} bounds={stage} name={s.name} tilt={s.tilt} delay={i * 0.12} className={s.className} />
      ))}
      {/* Room is kept at the bottom of a phone screen for the stickers. */}
      <main className={`relative z-20 mx-auto w-full max-w-[76rem] flex-1 px-5 pt-5 sm:px-10 ${stickers.length ? "pb-[40vmin] lg:pb-14" : "pb-14"}`}>
        <div className="flex items-center justify-between gap-4">
          <CurtainLink href="/?new" className="poster inline-block text-2xl">
            Secret <span className="loud">Santa</span>
          </CurtainLink>
          <CurtainLink href="/?new" className="cta cta-plain cta-sm">
            Home
          </CurtainLink>
        </div>
        {room && error && (
          <p role="status" className="problem mt-3 text-sm">
            {error}
          </p>
        )}
        <AnimatePresence mode="wait" initial={false}>
          <motion.div
            key={key}
            className={`mt-6 lg:mt-9 ${showSteps ? "grid gap-x-14 gap-y-10 lg:grid-cols-[minmax(0,1fr)_23rem]" : ""}`}
            initial={{ opacity: 0, y: 70, rotate: -1.5 }}
            animate={{ opacity: 1, y: 0, rotate: 0 }}
            exit={{ opacity: 0, y: -50, rotate: 1.5 }}
            transition={{ type: "spring", stiffness: 210, damping: 22 }}
          >
            {screen}
            {showSteps && (
              <aside className="lg:pt-3">
                <Steps current={step} />
              </aside>
            )}
          </motion.div>
        </AnimatePresence>
      </main>
    </div>
  );
}
