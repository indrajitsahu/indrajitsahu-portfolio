"use client";

import { usePathname } from "next/navigation";
import { useEffect, useRef } from "react";

const GAP = 26;
const RADIUS = 1.4;
const PROXIMITY = 140;
/** Furthest a dot leans toward the cursor, in px. */
const PULL = 22;
// Underdamped, so dots wobble once or twice on the way home.
const STIFFNESS = 180;
const DAMPING = 11;

const WAVE_SPEED = 750;
const WAVE_REACH = 320;
const WAVE_BAND = 36;
const WAVE_FORCE = 3200;

const REST = [31, 31, 38];
const ORANGE = [255, 94, 26];
const WHITE = [255, 255, 255];

const mix = (from: number[], to: number[], t: number) => from.map((c, i) => Math.round(c + (to[i] - c) * t));

/** Rest color, through orange, to white right under the cursor. */
function colorAt(swell: number) {
  const t = Math.min(Math.max(swell, 0), 1);
  return (t < 0.5 ? mix(REST, ORANGE, t * 2) : mix(ORANGE, WHITE, t * 2 - 1)).join();
}

interface Dot {
  homeX: number;
  homeY: number;
  /** Offset from home. */
  x: number;
  y: number;
  vx: number;
  vy: number;
  /** 0 at rest, 1 at double size. */
  swell: number;
  vSwell: number;
}

/** Links, fields, cards and anything else with a fill of its own are not empty background. */
function isBackground(target: EventTarget | null) {
  if (!(target instanceof Element) || target.closest("a, button, input, textarea, label, dialog")) return false;
  for (let el: Element | null = target; el && el !== document.body; el = el.parentElement) {
    if (getComputedStyle(el).backgroundColor !== "rgba(0, 0, 0, 0)") return false;
  }
  return true;
}

/**
 * Dots behind the public pages that lean toward the mouse and spring back.
 * Resting dots are painted once to a separate layer, and the loop stops when nothing moves.
 */
export function InteractiveDotGrid() {
  const disabled = usePathname().startsWith("/admin-indrajit");
  const ref = useRef<HTMLCanvasElement>(null);

  useEffect(() => {
    const canvas = ref.current;
    const ctx = canvas?.getContext("2d");
    const restLayer = document.createElement("canvas");
    const restCtx = restLayer.getContext("2d");
    if (!canvas || !ctx || !restCtx) return;

    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)");
    const hasMouse = window.matchMedia("(any-pointer: fine)");
    const isStatic = () => reduced.matches || !hasMouse.matches;

    let dots: Dot[] = [];
    let width = 0;
    let height = 0;
    let cursor: { x: number; y: number } | null = null;
    let waves: { x: number; y: number; radius: number }[] = [];
    let frame = 0;
    let last = 0;
    let resizeTimer = 0;

    function build() {
      if (!canvas || !ctx || !restCtx) return;
      const ratio = Math.min(window.devicePixelRatio, 2);
      width = window.innerWidth;
      height = window.innerHeight;
      for (const layer of [canvas, restLayer]) {
        layer.width = Math.round(width * ratio);
        layer.height = Math.round(height * ratio);
      }
      // Fixed CSS size, so the grid never stretches while a resize is still going on.
      canvas.style.width = `${width}px`;
      canvas.style.height = `${height}px`;
      ctx.setTransform(ratio, 0, 0, ratio, 0, 0);
      restCtx.setTransform(ratio, 0, 0, ratio, 0, 0);

      dots = [];
      restCtx.fillStyle = `rgba(${REST.join()},0.9)`;
      for (let homeY = (height % GAP) / 2; homeY <= height; homeY += GAP) {
        for (let homeX = (width % GAP) / 2; homeX <= width; homeX += GAP) {
          dots.push({ homeX, homeY, x: 0, y: 0, vx: 0, vy: 0, swell: 0, vSwell: 0 });
          restCtx.beginPath();
          restCtx.arc(homeX, homeY, RADIUS, 0, Math.PI * 2);
          restCtx.fill();
        }
      }
      ctx.drawImage(restLayer, 0, 0, width, height);
      wake();
    }

    function tick(now: number) {
      if (!ctx) return;
      const dt = Math.min((now - last) / 1000, 1 / 30);
      last = now;
      waves.forEach((wave) => (wave.radius += WAVE_SPEED * dt));
      waves = waves.filter((wave) => wave.radius < WAVE_REACH);

      let moving = waves.length > 0;
      const awake: Dot[] = [];
      for (const dot of dots) {
        let targetX = 0;
        let targetY = 0;
        let targetSwell = 0;
        if (cursor) {
          const dx = cursor.x - dot.homeX;
          const dy = cursor.y - dot.homeY;
          const distance = Math.hypot(dx, dy);
          if (distance < PROXIMITY) {
            const near = 1 - distance / PROXIMITY;
            targetSwell = near * near * (3 - 2 * near);
            // Dots close to the cursor lean less, so they do not pile up under it.
            const pull = Math.min(PULL * targetSwell, distance * 0.45) / (distance || 1);
            targetX = dx * pull;
            targetY = dy * pull;
          }
        }
        for (const wave of waves) {
          const dx = dot.homeX - wave.x;
          const dy = dot.homeY - wave.y;
          const distance = Math.hypot(dx, dy);
          if (distance > 0 && Math.abs(distance - wave.radius) < WAVE_BAND) {
            const force = WAVE_FORCE * (1 - wave.radius / WAVE_REACH) * dt;
            dot.vx += (dx / distance) * force;
            dot.vy += (dy / distance) * force;
            dot.vSwell += (force / WAVE_FORCE) * 170;
          }
        }

        dot.vx += ((targetX - dot.x) * STIFFNESS - dot.vx * DAMPING) * dt;
        dot.vy += ((targetY - dot.y) * STIFFNESS - dot.vy * DAMPING) * dt;
        dot.vSwell += ((targetSwell - dot.swell) * STIFFNESS - dot.vSwell * DAMPING) * dt;
        dot.x += dot.vx * dt;
        dot.y += dot.vy * dt;
        dot.swell += dot.vSwell * dt;

        const settled =
          Math.abs(dot.vx) + Math.abs(dot.vy) < 0.6 &&
          Math.abs(targetX - dot.x) + Math.abs(targetY - dot.y) < 0.06 &&
          Math.abs(dot.vSwell) < 0.03 &&
          Math.abs(targetSwell - dot.swell) < 0.004;
        if (settled) {
          dot.x = targetX;
          dot.y = targetY;
          dot.swell = targetSwell;
          dot.vx = dot.vy = dot.vSwell = 0;
        } else {
          moving = true;
        }
        if (!settled || targetSwell > 0) awake.push(dot);
      }

      ctx.clearRect(0, 0, width, height);
      ctx.drawImage(restLayer, 0, 0, width, height);
      const hole = RADIUS + 1;
      for (const { homeX, homeY } of awake) ctx.clearRect(homeX - hole, homeY - hole, hole * 2, hole * 2);
      for (const dot of awake) {
        const x = dot.homeX + dot.x;
        const y = dot.homeY + dot.y;
        const radius = RADIUS * (1 + Math.max(dot.swell, -0.4));
        const color = colorAt(dot.swell);
        if (dot.swell > 0.15) {
          ctx.fillStyle = `rgba(${color},${0.14 * Math.min(dot.swell, 1)})`;
          ctx.beginPath();
          ctx.arc(x, y, radius * 2.6, 0, Math.PI * 2);
          ctx.fill();
        }
        ctx.fillStyle = `rgba(${color},0.9)`;
        ctx.beginPath();
        ctx.arc(x, y, radius, 0, Math.PI * 2);
        ctx.fill();
      }

      frame = moving ? requestAnimationFrame(tick) : 0;
    }

    function wake() {
      if (frame || document.hidden || isStatic()) return;
      last = performance.now();
      frame = requestAnimationFrame(tick);
    }

    function sleep() {
      cancelAnimationFrame(frame);
      frame = 0;
    }

    function move(event: MouseEvent) {
      cursor = { x: event.clientX, y: event.clientY };
      wake();
    }

    function leave() {
      cursor = null;
      wake();
    }

    function click(event: MouseEvent) {
      if (isStatic() || !isBackground(event.target)) return;
      waves.push({ x: event.clientX, y: event.clientY, radius: 0 });
      wake();
    }

    function resize() {
      clearTimeout(resizeTimer);
      resizeTimer = window.setTimeout(() => {
        sleep();
        build();
      }, 150);
    }

    const visibility = () => (document.hidden ? sleep() : wake());
    const root = document.documentElement;

    build();
    window.addEventListener("mousemove", move, { passive: true });
    window.addEventListener("click", click);
    window.addEventListener("resize", resize);
    root.addEventListener("mouseleave", leave);
    document.addEventListener("visibilitychange", visibility);
    // Switching to reduced motion mid-visit repaints the plain grid.
    reduced.addEventListener("change", resize);
    return () => {
      sleep();
      clearTimeout(resizeTimer);
      window.removeEventListener("mousemove", move);
      window.removeEventListener("click", click);
      window.removeEventListener("resize", resize);
      root.removeEventListener("mouseleave", leave);
      document.removeEventListener("visibilitychange", visibility);
      reduced.removeEventListener("change", resize);
    };
  }, [disabled]);

  if (disabled) return null;
  return <canvas ref={ref} aria-hidden className="pointer-events-none fixed inset-0 z-0" />;
}
