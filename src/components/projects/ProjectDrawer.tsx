"use client";

import { motion } from "framer-motion";
import { Check, X } from "lucide-react";
import { useEffect, useRef, type ReactNode } from "react";
import { Button, tactile } from "@/components/ui/Button";
import { accentText } from "@/lib/accent";
import type { Row } from "@/lib/content-schema";
import { ProjectPreview } from "./ProjectPreview";

function Block({ title, children }: { title: string; children: ReactNode }) {
  return (
    <section className="border-t border-line py-6">
      <h3 className="display mb-3 text-lg font-bold tracking-[-0.02em]">{title}</h3>
      {children}
    </section>
  );
}

/** Native modal dialog, so focus trapping and background inertness come for free. */
export function ProjectDrawer({ project, onClose }: { project: Row<"featured_projects">; onClose: () => void }) {
  const ref = useRef<HTMLDialogElement>(null);
  const architecture = project.architecture.split("\n").filter((line) => line.trim());
  const metrics = [
    ...(project.impact_metric
      ? [{ value: project.impact_metric, label: project.impact_label, color: project.color_preset }]
      : []),
    ...project.extra_metrics,
  ];

  useEffect(() => {
    const dialog = ref.current;
    const opener = document.activeElement as HTMLElement | null;
    const root = document.documentElement;
    if (dialog && !dialog.open) dialog.showModal();
    root.style.overflow = "hidden";
    return () => {
      dialog?.close();
      root.style.overflow = "";
      opener?.focus({ preventScroll: true });
    };
  }, []);

  return (
    <dialog
      ref={ref}
      aria-labelledby="drawer-title"
      onCancel={(event) => {
        event.preventDefault();
        onClose();
      }}
      className="fixed inset-0 m-0 size-full max-h-none max-w-none overflow-hidden bg-transparent text-white backdrop:bg-transparent"
    >
      <motion.div
        aria-hidden
        onClick={onClose}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        className="absolute inset-0 bg-black/70 backdrop-blur-sm"
      />
      <motion.div
        initial={{ x: "100%" }}
        animate={{ x: 0 }}
        exit={{ x: "100%" }}
        transition={{ type: "spring", stiffness: 320, damping: 36 }}
        className="absolute inset-y-0 right-0 w-full max-w-[600px] overflow-y-auto overscroll-contain border-l border-line bg-surface p-5 sm:p-8"
      >
        <div className="mb-5 flex items-start justify-between gap-4">
          <div>
            <p className="text-sm text-muted">{project.subtitle}</p>
            <h2 id="drawer-title" className="display mt-1 text-3xl leading-[1.05] sm:text-4xl">
              {project.title}
            </h2>
          </div>
          <motion.button
            {...tactile}
            type="button"
            onClick={onClose}
            aria-label="Close project details"
            data-cursor-type="close"
            data-cursor-color="white"
            className="grid size-11 shrink-0 place-items-center rounded-full border border-line bg-raised tactile-dark transition-colors hover:border-white/25"
          >
            <X aria-hidden className="size-5" />
          </motion.button>
        </div>

        <div className="h-64">
          <ProjectPreview project={project} />
        </div>

        <dl className="flex flex-wrap gap-x-8 gap-y-4 py-6">
          {metrics.map(({ value, label, color }) => (
            <div key={label} className="flex flex-col-reverse">
              <dt className="text-sm text-muted">{label}</dt>
              <dd className={`display text-3xl ${accentText[color]}`}>{value}</dd>
            </div>
          ))}
        </dl>

        {project.problem && (
          <Block title="The problem">
            <p className="leading-relaxed text-muted">{project.problem}</p>
          </Block>
        )}

        {architecture.length > 0 && <Block title="Architecture">
          <ul className="space-y-3">
            {architecture.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed text-muted">
                <span aria-hidden className="mt-2.5 size-2 shrink-0 rounded-[2px] bg-red" />
                {item}
              </li>
            ))}
          </ul>
        </Block>}

        {project.outcomes.length > 0 && <Block title="Impact">
          <ul className="space-y-3">
            {project.outcomes.map((item) => (
              <li key={item} className="flex gap-3 leading-relaxed">
                <Check aria-hidden className="mt-1 size-4 shrink-0 text-green" strokeWidth={3} />
                {item}
              </li>
            ))}
          </ul>
        </Block>}

        {project.tech_tags.length > 0 && <Block title="Built with">
          <ul className="flex flex-wrap gap-2">
            {project.tech_tags.map((tag) => (
              <li
                key={tag}
                className="rounded-full border border-line bg-raised px-3 py-1.5 font-mono text-xs"
              >
                {tag}
              </li>
            ))}
          </ul>
        </Block>}

        {(project.github_url || project.live_url) && (
          <div className="flex flex-wrap gap-3 pb-4">
            {project.github_url && (
              <Button href={project.github_url} external arrow="diagonal" cursor="github" cursorColor="orange">
                View on GitHub
              </Button>
            )}
            {project.live_url && (
              <Button
                href={project.live_url}
                external
                variant="outline"
                arrow="diagonal"
                cursor="demo"
                cursorColor="white"
              >
                Live demo
              </Button>
            )}
          </div>
        )}
      </motion.div>
    </dialog>
  );
}
