/** Scrolls to the very top and drops any #section from the address bar. */
export function scrollToTop() {
  const { pathname, search } = window.location;
  window.history.replaceState(null, "", pathname + search);
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  window.scrollTo({ top: 0, behavior: reduced ? "instant" : "smooth" });
}
