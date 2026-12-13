"use client";

import { motion } from "framer-motion";
import { ArrowRight, Check, Database, Mail, Puzzle, Server, Sparkles, Waves } from "lucide-react";
import Image from "next/image";
import type { CSSProperties } from "react";
import { accentFill, accentVar } from "@/lib/accent";
import type { Row } from "@/lib/content-schema";

const view = { once: true, amount: 0.4 };

function Pipeline() {
  const nodes = [
    { icon: Server, label: "On-prem" },
    { icon: Waves, label: "Delta Lake" },
    { icon: Database, label: "Databricks" },
  ];
  const bars = [
    { label: "On-prem", width: "100%", fill: "bg-white/25" },
    { label: "Databricks", width: "25%", fill: "bg-green" },
  ];
  return (
    <>
      <div className="flex items-center justify-between">
        {nodes.map(({ icon: Icon, label }, i) => (
          <div key={label} className="contents">
            {i > 0 && (
              <div className="relative mx-1 mb-5 h-px flex-1 overflow-hidden bg-white/20">
                <motion.span
                  className="absolute inset-y-0 w-1/2 bg-green"
                  initial={{ x: "-100%" }}
                  whileInView={{ x: "200%" }}
                  viewport={{ amount: 0.4 }}
                  transition={{ duration: 1.6, repeat: Infinity, ease: "linear", delay: i * 0.5 }}
                />
              </div>
            )}
            <div className="flex flex-col items-center gap-1.5">
              <span className="grid size-10 place-items-center rounded-xl border border-line bg-raised">
                <Icon className="size-[18px]" />
              </span>
              <span className="text-[11px] text-muted">{label}</span>
            </div>
          </div>
        ))}
      </div>
      <div className="mt-5 space-y-2.5">
        <p className="text-[11px] text-muted">Job execution time</p>
        {bars.map(({ label, width, fill }, i) => (
          <div key={label} className="flex items-center gap-3 text-[11px]">
            <span className="w-16 text-white/80">{label}</span>
            <span className="h-3 flex-1 rounded-full bg-white/5">
              <motion.span
                className={`block h-full rounded-full ${fill}`}
                initial={{ width: 0 }}
                whileInView={{ width }}
                viewport={view}
                transition={{ duration: 1.1, delay: 0.2 + i * 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function Modernize() {
  const upgrades = [
    ["Legacy ASP.NET", "ASP.NET Core"],
    ["Telerik UI", "React components"],
    ["Sync calls", "Redis + async"],
  ];
  const bars = [
    { label: "Before", width: "100%", fill: "bg-white/25" },
    { label: "After", width: "30%", fill: "bg-red" },
  ];
  return (
    <>
      <div className="space-y-2">
        {upgrades.map(([from, to], i) => (
          <motion.div
            key={from}
            initial={{ opacity: 0, y: 12 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={view}
            transition={{ delay: 0.15 + i * 0.14 }}
            className="grid grid-cols-[1fr_auto_1.2fr] items-center gap-2 text-xs"
          >
            <span className="rounded-lg border border-dashed border-white/20 px-2.5 py-2.5 text-muted">
              {from}
            </span>
            <ArrowRight className="size-4 text-red" />
            <span className="flex items-center justify-between gap-2 rounded-lg bg-raised px-2.5 py-2.5 font-semibold">
              {to}
              <Check className="size-3.5 shrink-0 text-red" strokeWidth={3} />
            </span>
          </motion.div>
        ))}
      </div>
      <div className="mt-5 space-y-2.5">
        <p className="text-[11px] text-muted">Manual upgrade effort</p>
        {bars.map(({ label, width, fill }, i) => (
          <div key={label} className="flex items-center gap-3 text-[11px]">
            <span className="w-10 text-white/80">{label}</span>
            <span className="h-3 flex-1 rounded-full bg-white/5">
              <motion.span
                className={`block h-full rounded-full ${fill}`}
                initial={{ width: 0 }}
                whileInView={{ width }}
                viewport={view}
                transition={{ duration: 1.1, delay: 0.4 + i * 0.25, ease: [0.16, 1, 0.3, 1] }}
              />
            </span>
          </div>
        ))}
      </div>
    </>
  );
}

function Plugins() {
  const plugins = ["Region tax rules", "Client rules", "Regression tests"];
  return (
    <div className="grid grid-cols-[0.8fr_1fr] items-stretch gap-3">
      <div className="flex flex-col items-center justify-center gap-2 rounded-xl bg-neutral-100 p-4 text-center">
        <Server className="size-6 text-orange" />
        <span className="text-sm font-semibold">Core product</span>
        <span className="text-[11px] text-neutral-600">stays untouched</span>
      </div>
      <div className="space-y-2.5">
        {plugins.map((label, i) => (
          <motion.div
            key={label}
            initial={{ x: 36, opacity: 0 }}
            whileInView={{ x: 0, opacity: 1 }}
            viewport={view}
            transition={{ type: "spring", stiffness: 260, damping: 20, delay: 0.2 + i * 0.14 }}
            className="relative flex items-center gap-2 rounded-xl bg-orange px-3 py-2.5 text-xs font-semibold text-white before:absolute before:top-1/2 before:-left-3 before:h-2 before:w-3 before:-translate-y-1/2 before:bg-orange"
          >
            <Puzzle className="size-4 shrink-0" />
            {label}
          </motion.div>
        ))}
      </div>
    </div>
  );
}

function Agent() {
  const steps = [
    { icon: Database, label: "Azure SQL: find expired users" },
    { icon: Mail, label: "SMTP: send renewal emails" },
  ];
  return (
    <div className="space-y-2.5 text-xs">
      <motion.p
        initial={{ opacity: 0, y: 10 }}
        whileInView={{ opacity: 1, y: 0 }}
        viewport={view}
        className="ml-auto w-fit rounded-2xl rounded-br-md bg-purple px-3.5 py-2.5 font-medium"
      >
        Send renewal emails to expired users
      </motion.p>
      <div className="rounded-2xl rounded-bl-md border border-line bg-raised p-3">
        <p className="flex items-center gap-2 font-semibold">
          <Sparkles className="size-4 text-purple-soft" />
          Claude via MCP
        </p>
        <ul className="mt-2.5 space-y-2">
          {steps.map(({ icon: Icon, label }, i) => (
            <motion.li
              key={label}
              initial={{ opacity: 0, x: -10 }}
              whileInView={{ opacity: 1, x: 0 }}
              viewport={view}
              transition={{ delay: 0.35 + i * 0.25 }}
              className="flex items-center gap-2 text-white/80"
            >
              <Icon className="size-3.5 shrink-0" />
              <span className="flex-1">{label}</span>
              <Check className="size-3.5 shrink-0 text-purple-soft" strokeWidth={3} />
            </motion.li>
          ))}
        </ul>
      </div>
    </div>
  );
}

const previews = { pipeline: Pipeline, modernize: Modernize, plugins: Plugins, agent: Agent };

/** The uploaded cover, or an illustrated mockup. Add a mockup by extending `previews`. */
export function ProjectPreview({
  project,
  compact,
}: {
  project: Row<"featured_projects">;
  /** A short cropped strip above the text when the card is narrow. */
  compact?: boolean;
}) {
  const { cover_image_url, mockup_preset, color_preset, design_preset } = project;
  const size = compact ? "order-first min-h-24 flex-1 @2xl:order-none @2xl:min-h-64" : "min-h-64";
  if (cover_image_url) {
    return (
      <div className={`relative h-full overflow-hidden rounded-xl bg-raised ${size}`}>
        <Image
          src={cover_image_url}
          alt=""
          fill
          sizes="(min-width: 1024px) 560px, 100vw"
          className="object-cover transition-transform duration-500 ease-out-expo group-hover/arrow:scale-[1.03]"
        />
      </div>
    );
  }
  const Preview = previews[mockup_preset];
  const panel =
    design_preset === "glass"
      ? "border border-line bg-raised bg-[radial-gradient(100%_80%_at_50%_100%,color-mix(in_srgb,var(--glow)_38%,transparent),transparent_75%)]"
      : accentFill[color_preset];
  // The plugin mockup is drawn for a white panel, the others for a black one.
  const light = mockup_preset === "plugins";
  return (
    <div
      aria-hidden
      style={{ "--glow": accentVar[color_preset] } as CSSProperties}
      className={`grid h-full justify-items-center overflow-hidden rounded-xl p-4 sm:p-5 ${size} ${
        compact ? "@2xl:items-center" : "items-center"
      } ${panel}`}
    >
      <div
        className={`w-full max-w-[25rem] rounded-2xl p-5 shadow-2xl shadow-black/40 transition-transform duration-500 ease-out-expo group-hover/arrow:-translate-y-1.5 ${
          light ? "bg-white text-ink" : "bg-ink text-white"
        }`}
      >
        <Preview />
      </div>
    </div>
  );
}
