"use client";

import { MotionConfig } from "motion/react";
import { usePathname, useRouter } from "next/navigation";
import { createContext, Suspense, useCallback, useContext, useEffect, useState } from "react";

const CLOSE_MS = 560;

type DoorState = "intro" | "open" | "closed";

const CurtainContext = createContext<(href: string) => void>(() => undefined);

/** Navigate with the veil: it drops, the page changes behind it, it lifts. */
export function useCurtain() {
  return useContext(CurtainContext);
}

/** Tells the veil when a new page has arrived. Kept apart so reading the URL never holds up the page shell. */
function Arrival({ onArrive }: { onArrive: () => void }) {
  const pathname = usePathname();
  useEffect(() => {
    const timer = setTimeout(onArrive, 180);
    return () => clearTimeout(timer);
  }, [pathname, onArrive]);
  return null;
}

export default function Curtain({ children }: { children: React.ReactNode }) {
  const router = useRouter();
  // "intro" is the first load: the veil lifts by CSS alone, before any script has to run.
  const [state, setState] = useState<DoorState>("intro");

  const arrive = useCallback(() => setState((s) => (s === "closed" ? "open" : s)), []);

  const go = useCallback(
    (href: string) => {
      if (window.matchMedia("(prefers-reduced-motion: reduce)").matches) return router.push(href);
      setState("closed");
      setTimeout(() => {
        router.push(href);
        // Same page: nothing will change, so open again.
        if (href === window.location.pathname) setState("open");
      }, CLOSE_MS);
    },
    [router],
  );

  return (
    <CurtainContext.Provider value={go}>
      {/* Screen and list transitions follow the visitor's reduced-motion setting. */}
      <MotionConfig reducedMotion="user">{children}</MotionConfig>
      <Suspense>
        <Arrival onArrive={arrive} />
      </Suspense>
      <div className="veil" data-state={state} aria-hidden onAnimationEnd={() => setState((s) => (s === "intro" ? "open" : s))} />
    </CurtainContext.Provider>
  );
}

/** A link that plays the veil before leaving. */
export function CurtainLink({ href, className, children }: { href: string; className?: string; children: React.ReactNode }) {
  const go = useCurtain();
  return (
    <a
      href={href}
      className={className}
      onClick={(event) => {
        if (event.metaKey || event.ctrlKey || event.shiftKey || event.button !== 0) return;
        event.preventDefault();
        go(href);
      }}
    >
      {children}
    </a>
  );
}
