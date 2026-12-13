import { TransitionLink } from "@/components/PageTransition";

export default function NotFound() {
  return (
    <main className="grid min-h-svh place-content-center gap-6 px-5 text-center">
      <h1 className="display text-[clamp(5rem,22vw,14rem)] leading-none">404</h1>
      <p className="text-lg text-muted">This page does not exist.</p>
      <TransitionLink
        href="/"
        className="tactile mx-auto inline-flex h-12 items-center rounded-full bg-orange px-6 text-sm font-semibold text-white"
      >
        Back to the portfolio
      </TransitionLink>
    </main>
  );
}
