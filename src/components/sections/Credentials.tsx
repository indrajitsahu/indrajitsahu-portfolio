import { GraduationCap } from "lucide-react";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { Icon } from "@/components/ui/Icon";
import { accentText } from "@/lib/accent";
import type { Row } from "@/lib/content-schema";
import type { WithIcon } from "@/lib/portfolio-loader";

interface Props {
  impact: WithIcon<Row<"impact_cards">>[];
  certifications: WithIcon<Row<"certifications">>[];
  education: Row<"education">[];
}

export function Credentials({ impact, certifications, education }: Props) {
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="scroll-mt-24">
      <SectionHeading id="credentials-title" lines={["IMPACT &", "CREDENTIALS"]} />

      <Reveal className="mt-10">
        {/* Cards grow to fill their row, so any number of them leaves no gaps. */}
        <dl className="flex flex-wrap gap-px overflow-hidden rounded-2xl border border-line bg-line">
          {impact.map(({ id, metric, label, subtext, color_preset, icon }) => (
            <div
              key={id}
              className="flex grow basis-[40%] flex-col bg-surface p-4 transition-colors hover:bg-raised sm:p-5 @3xl:basis-[22%]"
            >
              <dd className={`display order-first flex items-center justify-between gap-2 text-[2rem] leading-none ${accentText[color_preset]}`}>
                {metric}
                {icon && <Icon node={icon} className="size-6" />}
              </dd>
              <dt className="mt-3 text-sm font-semibold">{label}</dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted">{subtext}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <h3 className="display mt-14 text-2xl font-bold">Certifications</h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {certifications.map(({ id, title, issuer, date_label, credential_url, icon }, i) => (
          <li key={id} className={i === 0 && certifications.length % 2 ? "sm:col-span-2" : ""}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <SpotlightCard
                accent="orange"
                className="press-card group/arrow flex h-full items-start justify-between gap-4 p-5"
              >
                <div>
                  <p className="inline-flex items-center gap-1.5 rounded-full border border-line bg-raised px-2.5 py-1 text-xs text-muted">
                    {icon && <Icon node={icon} className="size-3.5" />}
                    {[issuer, date_label].filter(Boolean).join(", ")}
                  </p>
                  <h4 className="mt-3 leading-snug font-semibold">
                    {credential_url ? (
  <a
                        href={credential_url}
                        target="_blank"
                        rel="noreferrer"
                        data-cursor-type="certificate"
                        data-cursor-color="orange"
                        className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-orange"
                      >
                        {title}
                      </a>
) : (
 title
)}
                  </h4>
                </div>
                {credential_url && <Arrow className="size-6 text-orange" />}
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>

      <h3 className="display mt-14 text-2xl font-bold">Education</h3>
      {education.map(({ id, degree, institution, period, score, coursework }) => {
        const [grade, ...scale] = score.split(" ");
        return (
          <Reveal key={id} className="mt-5">
            <div className="flex flex-col gap-6 rounded-2xl bg-paper p-6 text-ink sm:flex-row sm:items-start sm:justify-between">
              <div>
                <GraduationCap aria-hidden className="size-8 text-orange" strokeWidth={1.75} />
                <h4 className="display mt-4 max-w-[24rem] text-2xl leading-[1.1] font-bold">{degree}</h4>
                <p className="mt-3 text-neutral-600">{institution}</p>
                <p className="text-neutral-600">{period}</p>
                {coursework.length > 0 && (
                  <p className="mt-4 max-w-[28rem] text-sm leading-relaxed text-neutral-600">
                    Coursework: {coursework.join(", ")}
                  </p>
                )}
              </div>
              {score && (
                <p className="shrink-0">
                  <span className="display block text-5xl leading-none">{grade}</span>
                  <span className="mt-1 block text-sm text-neutral-600">{scale.join(" ")}</span>
                </p>
              )}
            </div>
          </Reveal>
        );
      })}
    </section>
  );
}
