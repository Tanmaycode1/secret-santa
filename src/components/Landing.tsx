"use client";

import { AnimatePresence, motion } from "motion/react";
import { useRouter } from "next/navigation";
import { useEffect, useMemo, useRef, useState, useSyncExternalStore } from "react";
import { createRoom, hasSeenRoom, lastRoom, myRooms, saveIdentity } from "@/lib/client";
import { CurtainLink, useCurtain } from "./Curtain";
import { Marquee, Snow } from "./Decor";
import DetailsForm from "./DetailsForm";
import PosterWord from "./PosterWord";
import Sticker from "./Sticker";

const slide = { duration: 0.5, ease: [0.16, 1, 0.3, 1] } as const;

const never = () => () => undefined;

/** Screen one is the poster you can play with. Screen two is the form. */
export default function Landing() {
  const [starting, setStarting] = useState(false);
  const stage = useRef<HTMLDivElement>(null);
  const go = useCurtain();
  const router = useRouter();
  // Read after the page loads: the server has no idea which room this browser was in.
  const room = useSyncExternalStore(never, lastRoom, () => null);
  const roomList = useSyncExternalStore(never, myRooms, () => "[]");
  const rooms = useMemo(() => JSON.parse(roomList) as { id: string; label: string }[], [roomList]);
  const wantsNew = useSyncExternalStore(never, () => hasSeenRoom() || window.location.search.includes("new"), () => true);

  // Opening the site drops you into your room. Coming home from a room, or "/?new", stays home.
  useEffect(() => {
    if (room && !wantsNew) router.replace(`/r/${room}`);
  }, [room, wantsNew, router]);
  if (room && !wantsNew) return <div className="screen" data-tone="red" />;

  return (
    <div ref={stage} className="screen flex h-svh flex-col" data-tone={starting ? "green" : "red"}>
      <Snow />
      <Marquee />
      {starting && <Sticker bounds={stage} name="santa" tilt={-10} className="bottom-[5%] left-[9%] w-[24vmin] max-lg:hidden" />}
      <AnimatePresence mode="wait" initial={false}>
        {starting ? (
          <motion.main
            key="form"
            className="relative z-20 mx-auto grid w-full max-w-[72rem] flex-1 content-start gap-x-16 gap-y-5 overflow-y-auto px-5 pb-8 pt-5 sm:px-10 lg:grid-cols-[1fr_27rem] lg:content-center"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={slide}
          >
            <div>
              <button type="button" className="cta cta-plain cta-sm" onClick={() => setStarting(false)}>
                Back
              </button>
              <h1 className="poster mt-4 text-[clamp(3.25rem,9vw,8rem)]">
                Start <br className="max-lg:hidden" />a <span className="loud">room</span>
              </h1>
              <p className="mt-4 max-w-[22rem] text-xl font-semibold max-lg:hidden">You host. Everyone else joins with your link.</p>
            </div>
            <DetailsForm
              withRoom
              submitLabel="Make the room"
              busyLabel="Making it…"
              onSubmit={async (d) => {
                const { roomId, memberId, token } = await createRoom({
                  name: d.name,
                  address: d.address,
                  phone: d.phone,
                  budget: d.budget,
                  // Midnight on the chosen day, in the host's own time zone.
                  revealAt: new Date(`${d.revealDate}T00:00`).toISOString(),
                });
                saveIdentity(roomId, { memberId, token });
                go(`/r/${roomId}`);
              }}
            />
          </motion.main>
        ) : (
          <motion.main
            key="poster"
            className="relative flex flex-1 flex-col justify-between px-5 pb-7 pt-4 sm:px-10 sm:pb-10"
            initial={{ opacity: 0, y: 60 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -40 }}
            transition={slide}
          >
            <h1 className="poster relative z-0 text-[min(29.5vw,24svh)] lg:text-[min(15.2vw,38svh)]">
              <PosterWord text="Secret" /> <br className="lg:hidden" />
              <PosterWord text="Santa" delay={0.25} className="loud" />
            </h1>

            <Sticker bounds={stage} name="santa" tilt={-8} delay={0} className="right-[3%] top-[36%] w-[44vmin] lg:right-[6%] lg:top-[33%] lg:w-[47vmin]" />
            <Sticker bounds={stage} name="tree" tilt={7} delay={0.1} className="left-[4%] top-[40%] w-[30vmin] lg:left-[39%] lg:top-[43%] lg:w-[32vmin]" />
            <Sticker bounds={stage} name="gift" tilt={-12} delay={0.2} className="left-[36%] top-[55%] w-[21vmin] lg:left-[57%] lg:top-[61%]" />
            <Sticker bounds={stage} name="deer" tilt={-6} delay={0.3} className="left-[23%] top-[33%] w-[18vmin] max-lg:hidden" />
            <Sticker bounds={stage} name="bell" tilt={14} delay={0.35} className="left-[70%] top-[66%] w-[14vmin] lg:left-[4%] lg:top-[35%] lg:w-[13vmin]" />
            <Sticker bounds={stage} name="candy" tilt={-20} delay={0.4} className="left-[8%] top-[64%] w-[13vmin] lg:left-[54%] lg:top-[33%] lg:w-[12vmin]" />
            <Sticker bounds={stage} name="snowman" tilt={6} delay={0.45} className="left-[13%] top-[49%] w-[17vmin] max-lg:hidden" />
            <Sticker bounds={stage} name="sled" tilt={8} delay={0.5} className="left-[74%] top-[79%] w-[15vmin] max-lg:hidden" />

            <div className="relative z-20 flex flex-col gap-5 lg:max-w-[30rem]">
              <p className="max-w-[19rem] text-xl font-bold leading-snug sm:text-2xl lg:max-w-none">
                Make a room. Send the link. Draw names. Open gifts on the 25th.
              </p>
              <div className="flex flex-wrap items-center gap-x-5 gap-y-3">
                <button type="button" className="cta" onClick={() => setStarting(true)}>
                  Start a room
                </button>
                {rooms.length === 0 && <span className="text-lg font-bold">Psst: grab the stickers. Throw them.</span>}
              </div>
              {rooms.length > 0 && (
                <div className="flex flex-wrap items-center gap-2">
                  <span className="field-label mb-0 mr-1">Your rooms</span>
                  {rooms.slice(0, 4).map((r) => (
                    <CurtainLink key={r.id} href={`/r/${r.id}`} className="tag text-base">
                      {r.label}
                    </CurtainLink>
                  ))}
                </div>
              )}
            </div>
          </motion.main>
        )}
      </AnimatePresence>
    </div>
  );
}
