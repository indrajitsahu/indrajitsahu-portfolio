import { profile } from "@/data/portfolio";

export function Footer() {
  return (
    <footer className="@container overflow-hidden border-t border-line px-5 pt-6 sm:px-8">
      <div className="mx-auto flex max-w-[1280px] flex-wrap justify-between gap-2 text-sm text-muted">
        <p>
          {profile.name}, {profile.location}
        </p>
        <a href="#top" className="transition-colors hover:text-white">
          Back to top
        </a>
      </div>
      <p
        aria-hidden
        className="display -mb-[0.16em] pt-6 text-center text-[20cqw] leading-[0.9] text-ghost uppercase select-none"
      >
        {profile.firstName}
      </p>
    </footer>
  );
}
