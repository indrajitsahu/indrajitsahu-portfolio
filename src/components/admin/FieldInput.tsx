"use client";

import { ArrowDown, ArrowUp, Plus, Search, X } from "lucide-react";
import { useState } from "react";
import { Icon } from "@/components/ui/Icon";
import { COLOR_PRESETS, ICONS } from "@/lib/admin-presets";
import type { ColorPreset } from "@/lib/content-schema";
import type { Field } from "./fields-config";
import { AdminButton, inputClass } from "./ui";
import { UploadBox } from "./UploadBox";

interface Metric {
  value: string;
  label: string;
  color: ColorPreset;
}

interface Props<T> {
  label: string;
  value: T;
  onChange: (value: T) => void;
}

function ColorPicker({ value, onChange, label }: Props<ColorPreset>) {
  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {Object.entries(COLOR_PRESETS).map(([key, { label: name, hex }]) => (
        <button
          key={key}
          type="button"
          aria-pressed={value === key}
          aria-label={name}
          title={name}
          onClick={() => onChange(key as ColorPreset)}
          style={{ background: hex }}
          className={`size-9 rounded-lg border border-white/25 outline-offset-2 ${
            value === key ? "outline-2 outline-white" : ""
          }`}
        />
      ))}
    </div>
  );
}

function IconPicker({ value, onChange, label, optional }: Props<string> & { optional?: boolean }) {
  const [open, setOpen] = useState(false);
  const [query, setQuery] = useState("");
  const names = Object.keys(ICONS).filter((name) => name.toLowerCase().includes(query.toLowerCase()));

  function pick(name: string) {
    onChange(name);
    setOpen(false);
  }

  return (
    <div>
      <div className="flex gap-2">
        <AdminButton
          aria-expanded={open}
          aria-label={`${label}: ${value || "none"}`}
          onClick={() => setOpen(!open)}
        >
          {ICONS[value] && <Icon node={ICONS[value]} className="size-5" />}
          {value || "No icon"}
        </AdminButton>
        {optional && value && (
          <AdminButton look="quiet" onClick={() => pick("")}>
            Remove
          </AdminButton>
        )}
      </div>
      {open && (
        <div className="mt-2 rounded-xl border border-white/15 bg-page p-3">
          <label className="relative block">
            <Search aria-hidden className="absolute top-3 left-3 size-4 text-muted" />
            <input
              autoFocus
              value={query}
              onChange={(event) => setQuery(event.target.value)}
              placeholder="Search icons"
              aria-label="Search icons"
              className={`${inputClass} pl-9!`}
            />
          </label>
          <div className="mt-3 grid max-h-56 grid-cols-[repeat(auto-fill,minmax(2.75rem,1fr))] gap-1.5 overflow-y-auto p-1">
            {names.map((name) => (
              <button
                key={name}
                type="button"
                title={name}
                aria-label={name}
                aria-pressed={name === value}
                onClick={() => pick(name)}
                className={`grid aspect-square place-items-center rounded-lg transition-colors ${
                  name === value ? "bg-orange text-white" : "bg-raised hover:bg-white/15"
                }`}
              >
                <Icon node={ICONS[name]} className="size-5" />
              </button>
            ))}
          </div>
          {!names.length && <p className="p-2 text-muted">No icon matches that.</p>}
        </div>
      )}
    </div>
  );
}

function TagsInput({ value, onChange, label }: Props<string[]>) {
  const [text, setText] = useState("");

  // Pasting "Redis, Docker" adds both.
  function add() {
    const fresh = text
      .split(",")
      .map((tag) => tag.trim())
      .filter((tag) => tag && !value.includes(tag));
    if (fresh.length) onChange([...value, ...new Set(fresh)]);
    setText("");
  }

  return (
    <div>
      {value.length > 0 && (
        <ul className="mb-2 flex flex-wrap gap-1.5">
          {value.map((tag) => (
            <li
              key={tag}
              className="flex items-center rounded-full border border-white/15 bg-raised pl-3 font-mono text-xs"
            >
              {tag}
              <button
                type="button"
                aria-label={`Remove ${tag}`}
                onClick={() => onChange(value.filter((other) => other !== tag))}
                className="grid size-8 place-items-center rounded-full text-muted hover:text-red"
              >
                <X aria-hidden className="size-3.5" />
              </button>
            </li>
          ))}
        </ul>
      )}
      <div className="flex gap-2">
        <input
          value={text}
          aria-label={`Add to ${label}`}
          placeholder="Type and press Enter"
          onChange={(event) => setText(event.target.value)}
          onBlur={add}
          onKeyDown={(event) => {
            if (event.key !== "Enter") return;
            event.preventDefault();
            add();
          }}
          className={inputClass}
        />
        <AdminButton square aria-label={`Add typed text to ${label}`} onClick={add}>
          <Plus aria-hidden className="size-4" />
        </AdminButton>
      </div>
    </div>
  );
}

function LinesInput({ value, onChange, label }: Props<string[]>) {
  function swap(i: number, j: number) {
    const next = [...value];
    [next[i], next[j]] = [next[j], next[i]];
    onChange(next);
  }

  return (
    <div className="space-y-2">
      {value.map((line, i) => (
        <div key={i} className="flex gap-1">
          <textarea
            rows={2}
            value={line}
            aria-label={`${label} ${i + 1}`}
            onChange={(event) =>
              onChange(value.map((other, j) => (j === i ? event.target.value : other)))
            }
            className={inputClass}
          />
          <div className="flex flex-col sm:flex-row">
            <AdminButton square look="quiet" aria-label={`Move point ${i + 1} up`} disabled={i === 0} onClick={() => swap(i, i - 1)}>
              <ArrowUp aria-hidden className="size-4" />
            </AdminButton>
            <AdminButton square look="quiet" aria-label={`Move point ${i + 1} down`} disabled={i === value.length - 1} onClick={() => swap(i, i + 1)}>
              <ArrowDown aria-hidden className="size-4" />
            </AdminButton>
            <AdminButton square look="quiet" aria-label={`Remove point ${i + 1}`} onClick={() => onChange(value.filter((_, j) => j !== i))}>
              <X aria-hidden className="size-4" />
            </AdminButton>
          </div>
        </div>
      ))}
      <AdminButton onClick={() => onChange([...value, ""])}>
        <Plus aria-hidden className="size-4" /> Add point
      </AdminButton>
    </div>
  );
}

function MetricsInput({ value, onChange, label }: Props<Metric[]>) {
  const edit = (i: number, change: Partial<Metric>) =>
    onChange(value.map((metric, j) => (j === i ? { ...metric, ...change } : metric)));

  return (
    <div className="space-y-2">
      {value.map((metric, i) => (
        <div key={i} className="flex flex-wrap items-center gap-2 rounded-xl border border-white/10 p-2.5">
          <input
            value={metric.value}
            placeholder="70%"
            aria-label={`${label} ${i + 1} value`}
            onChange={(event) => edit(i, { value: event.target.value })}
            className={`${inputClass} w-24!`}
          />
          <input
            value={metric.label}
            placeholder="less manual effort"
            aria-label={`${label} ${i + 1} label`}
            onChange={(event) => edit(i, { label: event.target.value })}
            className={`${inputClass} w-auto! min-w-40 flex-1`}
          />
          <ColorPicker
            label={`${label} ${i + 1} color`}
            value={metric.color}
            onChange={(color) => edit(i, { color })}
          />
          <AdminButton square look="quiet" aria-label={`Remove metric ${i + 1}`} onClick={() => onChange(value.filter((_, j) => j !== i))}>
            <X aria-hidden className="size-4" />
          </AdminButton>
        </div>
      ))}
      <AdminButton onClick={() => onChange([...value, { value: "", label: "", color: "green" }])}>
        <Plus aria-hidden className="size-4" /> Add metric
      </AdminButton>
    </div>
  );
}

function Choices({
  value,
  onChange,
  label,
  options,
  multi,
}: Props<string[]> & { options: Record<string, string>; multi?: boolean }) {
  function toggle(key: string) {
    if (!multi) return onChange([key]);
    onChange(value.includes(key) ? value.filter((other) => other !== key) : [...value, key]);
  }

  return (
    <div role="group" aria-label={label} className="flex flex-wrap gap-2">
      {Object.entries(options).map(([key, name]) => (
        <button
          key={key}
          type="button"
          aria-pressed={value.includes(key)}
          onClick={() => toggle(key)}
          className={`h-10 rounded-lg border px-3.5 text-sm font-medium transition-colors ${
            value.includes(key)
              ? "border-orange bg-orange/15 text-white"
              : "border-white/15 text-muted hover:text-white"
          }`}
        >
          {name}
        </button>
      ))}
    </div>
  );
}

function CoverInput({ value, onChange }: Props<string>) {
  return (
    <div className="grid gap-3 sm:grid-cols-2">
      <UploadBox kind="cover" label={value ? "Replace cover" : "Upload cover"} onDone={onChange} />
      {value && (
        <div>
          {/* eslint-disable-next-line @next/next/no-img-element -- small admin preview */}
          <img src={value} alt="Current cover" className="aspect-video w-full rounded-xl bg-page object-cover" />
          <AdminButton look="quiet" onClick={() => onChange("")}>
            Remove cover
          </AdminButton>
        </div>
      )}
    </div>
  );
}

/** One labelled field. The value's type follows from the field's kind. */
export function FieldInput({
  field,
  value,
  onChange,
  note,
}: {
  field: Field;
  value: unknown;
  onChange: (value: unknown) => void;
  note?: string;
}) {
  const { kind, label, half, optional, options = {} } = field;
  const shared = { label, onChange };
  const width = half ? "" : "sm:col-span-2";
  const hint = note ?? field.hint;
  const help = hint && <span className="block text-xs font-normal text-muted">{hint}</span>;

  if (kind === "toggle") {
    return (
      <label className={`flex cursor-pointer items-start gap-3 text-sm font-medium ${width}`}>
        <input
          type="checkbox"
          checked={value as boolean}
          onChange={(event) => onChange(event.target.checked)}
          className="mt-0.5 size-5 accent-orange"
        />
        <span className="space-y-1">
          <span className="block">{label}</span>
          {help}
        </span>
      </label>
    );
  }

  if (kind === "text" || kind === "textarea" || kind === "date") {
    const props = {
      value: (value as string | null) ?? "",
      onChange: (event: { target: { value: string } }) =>
        onChange(optional && !event.target.value ? null : event.target.value),
      className: inputClass,
    };
    return (
      <label className={`block space-y-1.5 text-sm font-medium ${width}`}>
        <span className="block">{label}</span>
        {kind === "textarea" ? <textarea rows={4} {...props} /> : <input type={kind} {...props} />}
        {help}
      </label>
    );
  }

  return (
    <div className={`space-y-2 text-sm font-medium ${width}`}>
      <p>{label}</p>
      {kind === "color" && <ColorPicker {...shared} value={value as ColorPreset} />}
      {kind === "icon" && <IconPicker {...shared} value={value as string} optional={optional} />}
      {kind === "tags" && <TagsInput {...shared} value={value as string[]} />}
      {kind === "lines" && <LinesInput {...shared} value={value as string[]} />}
      {kind === "metrics" && <MetricsInput {...shared} value={value as Metric[]} />}
      {kind === "image" && <CoverInput {...shared} value={value as string} />}
      {kind === "multi" && <Choices {...shared} multi options={options} value={value as string[]} />}
      {kind === "select" && (
        <Choices label={label} options={options} value={[value as string]} onChange={([key]) => onChange(key)} />
      )}
      {help}
    </div>
  );
}
