"use client";

import { useReducedMotion } from "framer-motion";
import { useEffect, useRef, type PointerEvent } from "react";

// 0 = thin and narrow, 1 = heavy and wide.
const REST = 0.55;
const SPREAD = 0.13;
const STIFFNESS = 170;
const DAMPING = 19;

const variation = (t: number) =>
  `"wght" ${Math.round(200 + 700 * t)}, "wdth" ${(75 + 60 * t).toFixed(1)}`;

/**
 * Giant name whose letters swell under the pointer while the rest compress.
 * The line is rescaled every frame, so it always spans the full width.
 */
export function Wordmark({ text }: { text: string }) {
  const box = useRef<HTMLDivElement>(null);
  const line = useRef<HTMLSpanElement>(null);
  const aim = useRef<(pointer: number | null) => void>(() => {});
  const reduced = useReducedMotion();

  useEffect(() => {
    const container = box.current!;
    const row = line.current!;
    const letters = [...row.children] as HTMLElement[];
    const springs = letters.map(() => ({ value: REST, speed: 0, target: REST }));
    let centers: number[] = [];
    let frame = 0;
    let last = 0;

    function fit() {
      row.style.transform = `scaleX(${container.clientWidth / row.offsetWidth})`;
    }

    function tick(now: number) {
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      let moving = false;
      springs.forEach((spring, i) => {
        spring.speed += ((spring.target - spring.value) * STIFFNESS - spring.speed * DAMPING) * dt;
        spring.value += spring.speed * dt;
        if (Math.abs(spring.target - spring.value) > 0.001 || Math.abs(spring.speed) > 0.01) {
          moving = true;
        } else {
          spring.value = spring.target;
          spring.speed = 0;
        }
        letters[i].style.fontVariationSettings = variation(spring.value);
      });
      fit();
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

    function measure() {
      // Resting letter centers as a fraction of the line, so they survive resizing.
      centers = letters.map((el) => (el.offsetLeft + el.offsetWidth / 2) / row.offsetWidth);
      fit();
    }

    measure();
    document.fonts.ready.then(measure);
    const observer = new ResizeObserver(fit);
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
    <div
      ref={box}
      aria-hidden
      onPointerMove={track}
      onPointerLeave={() => aim.current(null)}
      className="relative mt-[-2cqw] overflow-hidden font-flex text-[27cqw] leading-[1.22] whitespace-nowrap select-none"
    >
      <span ref={line} className="relative inline-block origin-left align-top">
        {text.split("").map((char, i) => (
          <span key={i} className="inline-block" style={{ fontVariationSettings: variation(REST) }}>
            {char}
          </span>
        ))}
      </span>
    </div>
  );
}
