import { GraduationCap } from "lucide-react";
import { Arrow } from "@/components/ui/Arrow";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { achievements, certifications, education } from "@/data/portfolio";

export function Credentials() {
  return (
    <section id="credentials" aria-labelledby="credentials-title" className="scroll-mt-24">
      <SectionHeading id="credentials-title" lines={["IMPACT &", "CREDENTIALS"]} />

      <Reveal className="mt-10">
        <dl className="grid grid-cols-2 gap-px overflow-hidden rounded-2xl border border-line bg-line @3xl:grid-cols-4">
          {achievements.map(({ value, label, detail }) => (
            <div key={label} className="flex flex-col bg-surface p-4 transition-colors hover:bg-raised sm:p-5">
              <dd className="display order-first text-[2rem] leading-none text-green">{value}</dd>
              <dt className="mt-3 text-sm font-semibold">{label}</dt>
              <dd className="mt-1 text-xs leading-relaxed text-muted">{detail}</dd>
            </div>
          ))}
        </dl>
      </Reveal>

      <h3 className="display mt-14 text-2xl font-bold">Certifications</h3>
      <ul className="mt-5 grid gap-4 sm:grid-cols-2">
        {certifications.map(({ title, provider, href }, i) => (
          <li key={title} className={i === 0 ? "sm:col-span-2" : ""}>
            <Reveal delay={(i % 2) * 0.08} className="h-full">
              <SpotlightCard
                accent="orange"
                className="press-card group/arrow flex h-full items-start justify-between gap-4 p-5"
              >
                <div>
                  <p className="w-fit rounded-full border border-line bg-raised px-2.5 py-1 text-xs text-muted">
                    {provider}
                  </p>
                  <h4 className="mt-3 leading-snug font-semibold">
                    <a
                      href={href}
                      target="_blank"
                      rel="noreferrer"
                      data-cursor-type="certificate"
                      data-cursor-color="orange"
                      className="after:absolute after:inset-0 after:rounded-2xl focus-visible:outline-none focus-visible:after:outline-2 focus-visible:after:outline-orange"
                    >
                      {title}
                    </a>
                  </h4>
                </div>
                <Arrow className="size-6 text-orange" />
              </SpotlightCard>
            </Reveal>
          </li>
        ))}
      </ul>

      <h3 className="display mt-14 text-2xl font-bold">Education</h3>
      <Reveal className="mt-5">
        <div className="flex flex-col gap-6 rounded-2xl bg-paper p-6 text-ink sm:flex-row sm:items-start sm:justify-between">
          <div>
            <GraduationCap aria-hidden className="size-8 text-orange" strokeWidth={1.75} />
            <h4 className="display mt-4 max-w-[24rem] text-2xl leading-[1.1] font-bold">
              {education.degree}
            </h4>
            <p className="mt-3 text-neutral-600">{education.school}</p>
            <p className="text-neutral-600">{education.period}</p>
            <p className="mt-4 max-w-[28rem] text-sm leading-relaxed text-neutral-600">
              Coursework: {education.coursework.join(", ")}
            </p>
          </div>
          <p className="shrink-0">
            <span className="display block text-5xl leading-none">{education.cgpa}</span>
            <span className="mt-1 block text-sm text-neutral-600">CGPA</span>
          </p>
        </div>
      </Reveal>
    </section>
  );
}
