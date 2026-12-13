// Runs before first paint. The admin area has no curtain.
const skipOnAdmin = `if(location.pathname.startsWith("/admin-indrajit"))document.documentElement.dataset.intro="skip"`;

/** Reveal curtain on every page load. Pure CSS (see globals.css), so it lifts even without JavaScript. */
export function Preloader({ name }: { name: string }) {
  return (
    <>
      <script dangerouslySetInnerHTML={{ __html: skipOnAdmin }} />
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
