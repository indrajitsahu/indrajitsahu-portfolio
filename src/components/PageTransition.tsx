"use client";

import { AnimatePresence, motion, useReducedMotion } from "framer-motion";
import Link from "next/link";
import { usePathname, useRouter } from "next/navigation";
import {
  createContext,
  useContext,
  useEffect,
  useState,
  type ComponentProps,
  type MouseEvent,
  type ReactNode,
} from "react";

const EASE = [0.76, 0, 0.24, 1] as const;
/** If a page never arrives, lift the curtain anyway so nobody is stuck behind it. */
const GIVE_UP_MS = 6000;

const TransitionContext = createContext<(href: string) => void>(() => {});

/** Slides a curtain over the page, navigates behind it, then reveals the new page. */
export function PageTransition({ children }: { children: ReactNode }) {
  const router = useRouter();
  const pathname = usePathname();
  const reduced = useReducedMotion();
  const [trip, setTrip] = useState<{ href: string; from: string } | null>(null);
  // The new page has arrived: drop the trip, which plays the curtain's exit.
  if (trip && trip.from !== pathname) setTrip(null);

  useEffect(() => {
    if (!trip) return;
    const timer = setTimeout(() => setTrip(null), GIVE_UP_MS);
    return () => clearTimeout(timer);
  }, [trip]);

  function navigate(href: string) {
    if (reduced) router.push(href);
    else setTrip({ href, from: pathname });
  }

  return (
    <TransitionContext value={navigate}>
      {children}
      <AnimatePresence>
        {trip && (
          <motion.div
            key={trip.href}
            aria-hidden
            data-page-curtain
            variants={{ below: { y: "100%" }, covered: { y: 0 }, above: { y: "-100%" } }}
            initial="below"
            animate="covered"
            exit="above"
            transition={{ duration: 0.4, ease: EASE }}
            onAnimationComplete={(step) => step === "covered" && router.push(trip.href)}
            className="fixed inset-0 z-[95] grid place-items-center bg-page"
          >
            <span className="preloader-dot" />
          </motion.div>
        )}
      </AnimatePresence>
    </TransitionContext>
  );
}

/** Use for links between pages of this site. For #anchors and other sites use a plain <a>. */
export function TransitionLink({ onClick, ...props }: ComponentProps<typeof Link> & { href: string }) {
  const navigate = useContext(TransitionContext);
  const pathname = usePathname();

  function follow(event: MouseEvent<HTMLAnchorElement>) {
    onClick?.(event);
    const newTab = event.metaKey || event.ctrlKey || event.shiftKey || event.altKey;
    const samePage = new URL(props.href, window.location.href).pathname === pathname;
    if (event.defaultPrevented || newTab || samePage || props.target === "_blank") return;
    event.preventDefault();
    navigate(props.href);
  }

  return <Link {...props} onClick={follow} />;
}
