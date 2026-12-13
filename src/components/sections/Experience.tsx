"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Plus } from "lucide-react";
import { useState } from "react";
import { Reveal } from "@/components/ui/Reveal";
import { RichText } from "@/components/ui/RichText";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SpotlightCard } from "@/components/ui/SpotlightCard";
import { experience, type Experience as Job } from "@/data/portfolio";
import { accentVar } from "@/lib/accent";

function JobCard({ job, defaultOpen, id }: { job: Job; defaultOpen: boolean; id: string }) {
  const [open, setOpen] = useState(defaultOpen);

  return (
    <SpotlightCard accent={job.accent} className="overflow-hidden">
      <h3>
        <button
          type="button"
          aria-expanded={open}
          aria-controls={id}
          data-cursor-type="toggle"
          data-cursor-color={job.accent}
          onClick={() => setOpen(!open)}
          className="group flex w-full items-start justify-between gap-4 p-5 text-left outline-offset-[-3px] sm:p-6"
        >
          <span>
            <span className="display block text-2xl leading-tight font-bold">
              {job.company}
              {job.client && <span className="text-muted"> for {job.client}</span>}
            </span>
            <span className="mt-1.5 block text-sm text-muted">
              {job.role}, {job.location}
            </span>
            <span className="mt-1 block text-sm text-white/90">{job.period}</span>
          </span>
          <motion.span
            aria-hidden
            animate={{ rotate: open ? 45 : 0 }}
            transition={{ type: "spring", stiffness: 450, damping: 25 }}
            className="grid size-10 shrink-0 place-items-center rounded-full border border-line bg-raised tactile-dark transition-colors group-hover:bg-orange group-hover:text-white"
          >
            <Plus className="size-5" />
          </motion.span>
        </button>
      </h3>

      <div className="px-5 pb-5 sm:px-6 sm:pb-6">
        <p className="max-w-[60ch] leading-relaxed text-muted">{job.summary}</p>
        <dl className="mt-5 flex flex-wrap gap-x-10 gap-y-4">
          {job.wins.map(({ value, label }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className="display text-4xl text-green">{value}</dd>
            </div>
          ))}
        </dl>

        <div id={id}>
          <AnimatePresence initial={false}>
            {open && (
              <motion.div
                initial={{ height: 0, opacity: 0 }}
                animate={{ height: "auto", opacity: 1 }}
                exit={{ height: 0, opacity: 0 }}
                transition={{ type: "spring", stiffness: 260, damping: 32 }}
                className="overflow-hidden"
              >
                <ul className="mt-6 space-y-3.5 border-t border-line pt-6">
                  {job.highlights.map((text) => (
                    <li key={text} className="flex gap-3 text-[15px] leading-relaxed text-muted">
                      <span
                        aria-hidden
                        className="mt-[0.6em] size-1.5 shrink-0 rounded-full"
                        style={{ background: accentVar[job.accent] }}
                      />
                      <span>
                        <RichText text={text} />
                      </span>
                    </li>
                  ))}
                </ul>
                <ul className="mt-6 flex flex-wrap gap-2">
                  {job.stack.map((tech) => (
                    <li
                      key={tech}
                      className="rounded-full border border-line bg-raised px-3 py-1.5 font-mono text-xs"
                    >
                      {tech}
                    </li>
                  ))}
                </ul>
              </motion.div>
            )}
          </AnimatePresence>
        </div>
      </div>
    </SpotlightCard>
  );
}

export function Experience({ years }: { years: number }) {
  return (
    <section id="experience" aria-labelledby="experience-title" className="scroll-mt-24">
      <SectionHeading id="experience-title" lines={[`${years.toFixed(1)}+ YEARS OF`, "EXPERIENCE"]} />
      <ol className="relative mt-10 space-y-5 border-l border-dashed border-white/20 pl-5 sm:pl-8">
        {experience.map((job, i) => (
          <li key={job.company} className="relative">
            <span
              aria-hidden
              className="absolute top-8 -left-5 size-3 -translate-x-1/2 rounded-full ring-4 ring-page sm:-left-8"
              style={{ background: accentVar[job.accent] }}
            />
            <Reveal>
              <JobCard job={job} defaultOpen={i === 0} id={`job-${i}`} />
            </Reveal>
          </li>
        ))}
      </ol>
    </section>
  );
}
