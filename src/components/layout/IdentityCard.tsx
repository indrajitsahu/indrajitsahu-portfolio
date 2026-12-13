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
      <div className="flex items-center gap-4 lg:block">
        <motion.div
          data-reveal
          variants={rise}
          className="relative aspect-square w-26 shrink-0 overflow-hidden rounded-2xl bg-orange lg:mx-auto lg:aspect-[0.845] lg:h-[clamp(130px,calc(100svh-500px),290px)] lg:w-auto"
        >
          {profile.profile_image_url && (
            <Image
              src={profile.profile_image_url}
              alt={`Portrait of ${profile.name}`}
              fill
              priority
              sizes="(min-width: 1024px) 245px, 104px"
              className="object-cover"
            />
          )}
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

        <motion.div data-reveal variants={rise} className="min-w-0 lg:text-center">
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

          <p className="mt-2 text-[13px] leading-snug font-medium text-neutral-600 lg:mt-2.5 lg:text-[15px]">
            {profile.role}
            <br />
            {profile.focus}
          </p>
        </motion.div>
      </div>

      <motion.div
        data-reveal
        variants={rise}
        className="mt-3 flex flex-wrap items-center justify-between gap-x-2 gap-y-2 text-[11px] font-medium min-[375px]:text-xs lg:justify-center lg:gap-x-3"
      >
        <span className="inline-flex items-center gap-1 text-neutral-600">
          <MapPin aria-hidden className="size-3.5" />
          {profile.location}
        </span>
        {profile.status_text && (
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-2.5 py-1.5 text-white lg:px-3">
            <StatusDot accent={profile.is_available ? "green" : "red"} pulse={profile.is_available} />
            {profile.status_text}
          </span>
        )}
      </motion.div>

      <motion.div data-reveal variants={rise}>
        <SocialLinks links={socials} theme="light" className="mt-3 justify-between gap-x-1 lg:mt-4 lg:gap-x-2 lg:justify-center" />
      </motion.div>

      <motion.div data-reveal variants={rise}>
        <Button
          href={resume.href}
          download={resume.fileName}
          variant="dark"
          arrow="down"
          cursor="download"
          cursorColor="orange"
          className="mt-3 w-full lg:mt-4"
        >
          Download Resume
        </Button>
      </motion.div>
    </motion.aside>
  );
}
