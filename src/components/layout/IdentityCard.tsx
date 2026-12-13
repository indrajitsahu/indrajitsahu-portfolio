import { Flame, MapPin } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SocialLinks } from "@/components/ui/SocialLinks";
import { StatusDot } from "@/components/ui/StatusDot";
import { profile } from "@/data/portfolio";

export function IdentityCard() {
  return (
    <aside
      aria-label="About Indrajit"
      data-cursor-surface="light"
      className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-3xl bg-paper px-6 pt-6 pb-5 text-ink lg:max-w-none"
    >
      {/*
        PHOTO: replace the placeholder in three steps.
        1. Save a portrait (about 720x860) as /public/images/profile.jpg
        2. Set profile.photo to "/images/profile.jpg" in src/data/portfolio.ts
        3. Done. next/image handles resizing and compression.
      */}
      <div className="relative mx-auto aspect-[0.845] h-[clamp(130px,calc(100svh-500px),290px)] overflow-hidden rounded-2xl bg-orange">
        <Image
          src={profile.photo}
          alt={profile.photoAlt}
          fill
          priority
          sizes="245px"
          className="object-cover"
        />
      </div>

      <svg
        aria-hidden
        viewBox="0 0 344 120"
        className="pointer-events-none absolute top-0 left-0 w-full text-orange"
        fill="none"
        stroke="currentColor"
        strokeWidth="3"
        strokeDasharray="9 9"
      >
        <path d="M0 14C22 92 158 106 186 0" />
      </svg>

      <h2 className="display mt-4 text-center text-[2.125rem] leading-none">{profile.name}</h2>

      <div className="relative -mx-6 mt-2.5 h-9">
        <svg
          aria-hidden
          viewBox="0 0 170 36"
          className="absolute top-0 right-1/2 h-9 w-[170px] text-orange"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="9 9"
        >
          <path d="M0 33C60 34 110 26 154 14" />
        </svg>
        <span className="absolute left-1/2 grid size-9 -translate-x-1/2 place-items-center rounded-full bg-orange text-white">
          <Flame aria-hidden className="size-[18px]" fill="currentColor" strokeWidth={0} />
        </span>
      </div>

      <p className="mx-auto mt-2.5 text-center text-[15px] leading-snug font-medium text-neutral-600">
        {profile.role}
        <br />
        {profile.focus}
      </p>

      <div className="mt-3 flex flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-medium">
        <span className="inline-flex items-center gap-1 text-neutral-600">
          <MapPin aria-hidden className="size-3.5" />
          {profile.location}
        </span>
        <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-white">
          <StatusDot />
          {profile.status}
        </span>
      </div>

      <SocialLinks theme="light" className="mt-4 justify-center" />

      {/* Serves /public/resume.pdf. Replace that file to update the download. */}
      <Button
        href={profile.resume}
        download={profile.resumeFileName}
        variant="dark"
        arrow="down"
        cursor="Download CV"
        className="mt-4 w-full"
      >
        Download Resume
      </Button>
    </aside>
  );
}
