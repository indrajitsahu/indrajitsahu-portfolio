"use client";

import { motion } from "framer-motion";
import { Flame, MapPin } from "lucide-react";
import Image from "next/image";
import { usePreloaderDone } from "@/components/PreloaderProvider";
import { Button } from "@/components/ui/Button";
import { SocialLinks, type Social } from "@/components/ui/SocialLinks";
import { StatusDot } from "@/components/ui/StatusDot";
import type { Row } from "@/lib/content-schema";

const rise = {
  hidden: { opacity: 0, y: 12 },
  shown: { opacity: 1, y: 0, transition: { duration: 0.7, ease: [0.16, 1, 0.3, 1] } as const },
};
const card = {
  hidden: rise.hidden,
  shown: { ...rise.shown, transition: { ...rise.shown.transition, delayChildren: 0.12, staggerChildren: 0.07 } },
};
const spring = { type: "spring", stiffness: 300, damping: 18 } as const;
const portrait = {
  shown: { scale: 1, transition: spring },
  hover: { scale: 1.04, transition: spring },
};

/** Compact and horizontal on phones and tablets, a tall portrait card from lg up. */
export function IdentityCard({
  profile,
  socials,
  resume,
}: {
  profile: Row<"site_profile">;
  socials: Social[];
  resume: { href: string; fileName: string };
}) {
  const ready = usePreloaderDone();
  return (
    <motion.aside
      data-reveal
      variants={card}
      initial="hidden"
      animate={ready ? "shown" : "hidden"}
      aria-label={`About ${profile.name}`}
      className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-3xl bg-paper p-4 text-ink lg:max-w-none lg:px-6 lg:pt-6 lg:pb-5"
    >
      <div className="flex items-start gap-4 lg:block">
        <motion.div
          data-reveal
          variants={rise}
          whileHover="hover"
          className="relative z-10 aspect-square w-26 shrink-0 lg:mx-auto lg:aspect-[0.845] lg:h-[clamp(130px,calc(100svh-500px),290px)] lg:w-auto"
        >
          <div className="absolute bottom-0 left-1/2 aspect-square w-[92%] -translate-x-1/2 lg:w-full">
            <div className="absolute inset-0 rounded-full bg-[radial-gradient(circle_at_50%_30%,#ff6e2e,#ff5e1a_45%,#e64d0a)] shadow-[0_8px_20px_-8px_rgba(230,77,10,0.5)]" />
            {/* Taller than the circle and round only at the bottom: shoulders follow the curve, the head pops out. */}
            {profile.profile_image_url && (
              <div className="absolute inset-x-0 bottom-0 h-[125%] overflow-hidden rounded-b-full">
                <motion.div variants={portrait} className="absolute bottom-0 -left-[4%] aspect-square w-[108%] origin-bottom">
                  <Image
                    src={profile.profile_image_url}
                    alt={`Portrait of ${profile.name}`}
                    fill
                    priority
                    sizes="(min-width: 1024px) 265px, 104px"
                    className="object-contain object-bottom drop-shadow-[0_3px_5px_rgba(0,0,0,0.25)]"
                  />
                </motion.div>
              </div>
            )}
          </div>
        </motion.div>

        <svg
          aria-hidden
          viewBox="0 0 344 120"
          className="pointer-events-none absolute top-0 left-0 hidden w-full text-orange lg:block"
          fill="none"
          stroke="currentColor"
          strokeWidth="3"
          strokeDasharray="9 9"
        >
          <path d="M0 14C22 92 158 106 186 0" />
        </svg>

        <motion.div data-reveal variants={rise} className="flex min-h-26 min-w-0 flex-col justify-between gap-1 py-0.5 lg:block lg:min-h-0 lg:py-0 lg:text-center">
          <h2 className="display text-[1.625rem] leading-none lg:mt-4 lg:text-[2.125rem]">{profile.name}</h2>

          <div className="relative -mx-6 mt-2.5 hidden h-9 lg:block">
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

          <p className="text-[13px] leading-snug font-medium text-neutral-600 lg:mt-2.5 lg:text-[15px]">
            {profile.role}
            <br />
            {profile.focus}
          </p>
          <p className="flex items-center gap-1 text-xs font-medium text-neutral-600 lg:hidden">
            <MapPin aria-hidden className="size-3.5 shrink-0" />
            {profile.location}
          </p>
        </motion.div>
      </div>

      <motion.div data-reveal variants={rise} className="mt-3">
        <div className={`grid gap-2.5 lg:hidden ${profile.status_text ? "grid-cols-2" : ""}`}>
          {profile.status_text && (
            <span className="flex h-12 min-w-0 items-center justify-center gap-2 rounded-full bg-ink px-1 text-[13px] font-semibold whitespace-nowrap text-white">
              <StatusDot accent={profile.is_available ? "green" : "red"} pulse={profile.is_available} />
              <span className="truncate">{profile.is_available ? "Open to work" : profile.status_text}</span>
            </span>
          )}
          <Button href={resume.href} download={resume.fileName} variant="dark" arrow="down" className="max-[349px]:pl-3.5">
            Resume
          </Button>
        </div>
        <div className="hidden flex-wrap items-center justify-center gap-x-3 gap-y-2 text-xs font-medium lg:flex">
          <span className="inline-flex items-center gap-1 text-neutral-600">
            <MapPin aria-hidden className="size-3.5" />
            {profile.location}
          </span>
          {profile.status_text && (
            <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-white">
              <StatusDot accent={profile.is_available ? "green" : "red"} pulse={profile.is_available} />
              {profile.status_text}
            </span>
          )}
        </div>
      </motion.div>

      <motion.div data-reveal variants={rise}>
        <SocialLinks links={socials} theme="light" className="mt-3 justify-center gap-3 max-[349px]:gap-1 lg:mt-4 lg:gap-2" />
      </motion.div>

      <motion.div data-reveal variants={rise} className="hidden lg:block">
        <Button
          href={resume.href}
          download={resume.fileName}
          variant="dark"
          arrow="down"
          cursor="download"
          cursorColor="orange"
          className="mt-4 w-full"
        >
          Download Resume
        </Button>
      </motion.div>
    </motion.aside>
  );
}
