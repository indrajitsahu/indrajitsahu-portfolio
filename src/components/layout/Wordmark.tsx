"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, type PointerEvent } from "react";

// 0 = light and narrow, 1 = heaviest and widest.
const REST = 0.78;
const SPREAD = 0.13;
const STIFFNESS = 170;
const DAMPING = 19;

const weight = (t: number) => Math.round(Math.min(Math.max(300 + 640 * t, 300), 900));
const stretch = (t: number) => 0.65 + 0.7 * t;

/**
 * Giant name whose letters swell under the pointer while the rest compress.
 * Montserrat has no width axis, so width comes from scaleX. Letters are placed
 * by hand each frame, which keeps the name edge to edge without overlaps.
 */
export function Wordmark({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const aim = useRef<(pointer: number | null) => void>(() => {});
  const reduced = useReducedMotion();

  useEffect(() => {
    const container = box.current!;
    const letters = [...container.children] as HTMLElement[];
    const springs = letters.map(() => ({ value: REST, speed: 0, target: REST }));
    let centers: number[] = [];
    let frame = 0;
    let last = 0;

    /** Returns each letter's center as a fraction of the line. */
    function layout() {
      letters.forEach((el, i) => (el.style.fontWeight = `${weight(springs[i].value)}`));
      const widths = letters.map((el, i) => el.offsetWidth * stretch(springs[i].value));
      const total = widths.reduce((sum, width) => sum + width, 0);
      const fit = container.clientWidth / total;
      let x = 0;
      return letters.map((el, i) => {
        el.style.transform = `translateX(${x * fit}px) scaleX(${stretch(springs[i].value) * fit})`;
        const center = (x + widths[i] / 2) / total;
        x += widths[i];
        return center;
      });
    }

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      let moving = false;
      for (const spring of springs) {
        spring.speed += ((spring.target - spring.value) * STIFFNESS - spring.speed * DAMPING) * dt;
        spring.value += spring.speed * dt;
        if (Math.abs(spring.target - spring.value) > 0.001 || Math.abs(spring.speed) > 0.01) {
          moving = true;
        } else {
          spring.value = spring.target;
          spring.speed = 0;
        }
      }
      layout();
      frame = moving ? requestAnimationFrame(tick) : 0;
    }

    aim.current = (pointer) => {
      springs.forEach((spring, i) => {
        spring.target =
          pointer === null ? REST : Math.exp(-((pointer - centers[i]) ** 2) / (2 * SPREAD ** 2));
      });
      if (!frame) {
        last = performance.now();
        frame = requestAnimationFrame(tick);
      }
    };

    centers = layout();
    document.fonts.ready.then(() => (centers = layout()));
    const observer = new ResizeObserver(layout);
    observer.observe(container);
    return () => {
      observer.disconnect();
      cancelAnimationFrame(frame);
    };
  }, []);

  function track(event: PointerEvent<HTMLDivElement>) {
    if (reduced) return;
    const rect = event.currentTarget.getBoundingClientRect();
    aim.current((event.clientX - rect.left) / rect.width);
  }

  return (
    // The height ends on the baseline, so the letters sit flush on the page's bottom edge.
    <div
      ref={box}
      aria-hidden
      onPointerMove={track}
      onPointerLeave={() => aim.current(null)}
      className="relative mt-1 h-[0.745em] overflow-hidden font-wordmark text-[19cqw] leading-[0.78] whitespace-nowrap select-none"
    >
      {text.split("").map((char, i) => (
        <span
          key={i}
          className="absolute top-0 left-0 origin-left"
          style={{ fontWeight: weight(REST) }}
        >
          {char}
        </span>
      ))}
    </div>
  );
}
