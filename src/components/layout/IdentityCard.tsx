import { Flame, MapPin } from "lucide-react";
import Image from "next/image";
import { Button } from "@/components/ui/Button";
import { SocialLinks, type Social } from "@/components/ui/SocialLinks";
import { StatusDot } from "@/components/ui/StatusDot";
import type { Row } from "@/lib/content-schema";

export function IdentityCard({
  profile,
  socials,
  resume,
}: {
  profile: Row<"site_profile">;
  socials: Social[];
  resume: { href: string; fileName: string };
}) {
  return (
    <aside
      aria-label={`About ${profile.name}`}
      className="relative mx-auto w-full max-w-[400px] overflow-hidden rounded-3xl bg-paper px-6 pt-6 pb-5 text-ink lg:max-w-none"
    >
      <div className="relative mx-auto aspect-[0.845] h-[clamp(130px,calc(100svh-500px),290px)] overflow-hidden rounded-2xl bg-orange">
        {profile.profile_image_url && (
          <Image
            src={profile.profile_image_url}
            alt={`Portrait of ${profile.name}`}
            fill
            priority
            sizes="245px"
            className="object-cover"
          />
        )}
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
        {profile.status_text && (
          <span className="inline-flex items-center gap-2 rounded-full bg-ink px-3 py-1.5 text-white">
            <StatusDot accent={profile.is_available ? "green" : "red"} pulse={profile.is_available} />
            {profile.status_text}
          </span>
        )}
      </div>

      <SocialLinks links={socials} theme="light" className="mt-4 justify-center" />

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
    </aside>
  );
}
