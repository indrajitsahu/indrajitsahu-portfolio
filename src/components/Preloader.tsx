import { profile } from "@/data/portfolio";

// Runs before first paint, so a visited session never sees the curtain.
const skipIfSeen = `try{if(sessionStorage.getItem("intro"))document.documentElement.dataset.intro="seen";else sessionStorage.setItem("intro","1")}catch{}`;

/** Intro curtain. Pure CSS (see globals.css), so it lifts even if JavaScript never loads. */
export function Preloader() {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipIfSeen }} />
      <div aria-hidden className="preloader">
        <div className="preloader-content">
          <span className="preloader-dot" />
          <span className="display text-2xl font-bold">{profile.name}</span>
        </div>
        <span className="preloader-bar" />
      </div>
    </>
  );
}
