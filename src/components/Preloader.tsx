// Runs before first paint. The admin area has no curtain. Every other load starts at the very top:
// no restored scroll position and no #section left in the URL.
const beforePaint = `if (location.pathname.startsWith("/admin-indrajit")) {
  document.documentElement.dataset.intro = "skip";
} else {
  if ("scrollRestoration" in history) history.scrollRestoration = "manual";
  if (location.hash) history.replaceState(history.state, "", location.pathname + location.search);
  addEventListener("DOMContentLoaded", () => scrollTo({ top: 0, left: 0, behavior: "instant" }));
}`;

/** Reveal curtain on every page load. Pure CSS (see globals.css), so it lifts even without JavaScript. */
export function Preloader({ name }: { name: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: beforePaint }} />
      <div aria-hidden className="preloader">
        <div className="preloader-content">
          <span className="preloader-dot" />
          <span className="display text-2xl font-bold">{name}</span>
        </div>
        <span className="preloader-bar" />
      </div>
    </>
  );
}
