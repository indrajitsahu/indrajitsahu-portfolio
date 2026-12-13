"use client";

import { ArrowDown, ArrowUp, ChevronDown, Plus, Trash2 } from "lucide-react";
import { useState, useTransition } from "react";
import { deleteItem, reorderItems, saveItem } from "@/app/admin-indrajit/actions";
import { COLOR_PRESETS } from "@/lib/admin-presets";
import type { Row } from "@/lib/content-schema";
import { FieldInput } from "./FieldInput";
import { lists, type EditorTable, type Field } from "./fields-config";
import { AdminButton, useToast } from "./ui";

type AnyRow = { id: string; sort_order: number } & Record<string, unknown>;

interface Entry {
  row: AnyRow;
  /** Not in the database yet. */
  isNew?: boolean;
}

const asText = (value: unknown) => (Array.isArray(value) ? value.join(", ") : String(value ?? ""));

function ItemCard({
  table,
  entry,
  index,
  total,
  busy,
  onSaved,
  onRemove,
  onMove,
}: {
  table: EditorTable;
  entry: Entry;
  index: number;
  total: number;
  busy: boolean;
  onSaved: (row: AnyRow) => void;
  onRemove: () => void;
  onMove: (step: -1 | 1) => void;
}) {
  const { heading, detail, noun, fields } = lists[table] as unknown as {
    heading: string;
    detail: string;
    noun: string;
    fields: Field[];
  };
  const { row, isNew } = entry;
  const toast = useToast();
  const [draft, setDraft] = useState(row);
  const [open, setOpen] = useState(Boolean(isNew));
  const [confirming, setConfirming] = useState(false);
  const [error, setError] = useState("");
  const [saving, startSaving] = useTransition();
  const changed = isNew || fields.some(({ name }) => JSON.stringify(draft[name]) !== JSON.stringify(row[name]));
  const swatch = COLOR_PRESETS[(row.color_preset ?? row.accent_color) as keyof typeof COLOR_PRESETS];
  const title = asText(draft[heading]) || `New ${noun}`;

  function save() {
    startSaving(async () => {
      // Moving an item changes its position while its draft is open, so take the latest.
      const next = { ...draft, sort_order: row.sort_order };
      const result = await saveItem(table, next);
      setError(result.ok ? "" : result.error);
      if (!result.ok) return toast({ text: result.error, bad: true });
      onSaved(next);
      toast({ text: "Saved & Published!" });
    });
  }

  return (
    <li className="rounded-2xl border border-white/10 bg-surface">
      <div className="flex items-center gap-1 p-2 sm:p-3">
        <div className="flex flex-col sm:flex-row">
          <AdminButton square look="quiet" aria-label={`Move ${title} up`} disabled={busy || isNew || index === 0} onClick={() => onMove(-1)}>
            <ArrowUp aria-hidden className="size-4" />
          </AdminButton>
          <AdminButton square look="quiet" aria-label={`Move ${title} down`} disabled={busy || isNew || index === total - 1} onClick={() => onMove(1)}>
            <ArrowDown aria-hidden className="size-4" />
          </AdminButton>
        </div>
        <button
          type="button"
          aria-expanded={open}
          onClick={() => setOpen(!open)}
          className="flex min-w-0 flex-1 items-center gap-3 rounded-lg px-2 py-2 text-left"
        >
          {swatch && (
            <span aria-hidden className="size-3 shrink-0 rounded-full border border-white/30" style={{ background: swatch.hex }} />
          )}
          <span className="min-w-0 flex-1">
            <span className="block truncate font-semibold">{title}</span>
            <span className="block truncate text-xs text-muted">{asText(draft[detail])}</span>
          </span>
          {row.is_visible === false && (
            <span className="rounded-full border border-white/20 px-2 py-0.5 text-xs text-muted">Hidden</span>
          )}
          {changed && (
            <span className="rounded-full bg-orange/20 px-2 py-0.5 text-xs text-orange">Unsaved</span>
          )}
          <ChevronDown aria-hidden className={`size-4 shrink-0 transition-transform ${open ? "rotate-180" : ""}`} />
        </button>
      </div>

      {open && (
        <div className="border-t border-white/10 p-4 sm:p-5">
          <div className="grid gap-5 sm:grid-cols-2">
            {fields.map((field) => (
              <FieldInput
                key={field.name}
                field={field}
                value={draft[field.name]}
                onChange={(value) => setDraft((current) => ({ ...current, [field.name]: value }))}
              />
            ))}
          </div>
          {error && (
            <p role="alert" className="mt-5 text-sm text-red first-letter:uppercase">
              {error}
            </p>
          )}
          <div className="mt-6 flex flex-wrap items-center gap-2">
            <AdminButton look="primary" disabled={!changed || saving || busy} onClick={save}>
              {saving ? "Saving..." : "Save & publish"}
            </AdminButton>
            {changed && !isNew && (
              <AdminButton look="quiet" disabled={saving} onClick={() => setDraft(row)}>
                Undo changes
              </AdminButton>
            )}
            <span className="ml-auto flex gap-2">
              {confirming && (
                <AdminButton look="quiet" onClick={() => setConfirming(false)}>
                  Keep it
                </AdminButton>
              )}
              <AdminButton
                look="danger"
                disabled={saving || busy}
                onClick={() => (confirming || isNew ? onRemove() : setConfirming(true))}
              >
                <Trash2 aria-hidden className="size-4" />
                {confirming ? "Delete for good" : isNew ? "Discard" : "Delete"}
              </AdminButton>
            </span>
          </div>
        </div>
      )}
    </li>
  );
}

/** Add, edit, delete and reorder the rows of one table. */
export function ListEditor<T extends EditorTable>({ table, rows }: { table: T; rows: Row<T>[] }) {
  const { title, noun, hint, blank } = lists[table];
  const toast = useToast();
  const [entries, setEntries] = useState<Entry[]>(() =>
    rows.map((row) => ({ row: row as unknown as AnyRow })),
  );
  const [busy, startChange] = useTransition();

  function add() {
    const last = Math.max(-1, ...entries.map(({ row }) => row.sort_order));
    const row = { ...blank, id: crypto.randomUUID(), sort_order: last + 1 } as unknown as AnyRow;
    setEntries([...entries, { row, isNew: true }]);
  }

  function remove({ row, isNew }: Entry) {
    const drop = () => setEntries((all) => all.filter((entry) => entry.row.id !== row.id));
    if (isNew) return drop();
    startChange(async () => {
      const result = await deleteItem(table, row.id);
      if (!result.ok) return toast({ text: result.error, bad: true });
      drop();
      toast({ text: "Deleted & Published!" });
    });
  }

  function move(from: number, step: -1 | 1) {
    const next = [...entries];
    [next[from], next[from + step]] = [next[from + step], next[from]];
    // Unsaved rows go last, so the saved ones keep the positions sent to the server.
    const saved = next.filter((entry) => !entry.isNew);
    const ordered = [...saved, ...next.filter((entry) => entry.isNew)].map((entry, i) => ({
      ...entry,
      row: { ...entry.row, sort_order: i },
    }));
    const before = entries;
    setEntries(ordered);
    startChange(async () => {
      const result = await reorderItems(table, saved.map((entry) => entry.row.id));
      if (result.ok) return toast({ text: "Saved & Published!" });
      setEntries(before);
      toast({ text: result.error, bad: true });
    });
  }

  const savedCount = entries.filter((entry) => !entry.isNew).length;

  return (
    <section aria-label={title}>
      <div className="mb-4 flex flex-wrap items-end justify-between gap-3">
        <div>
          <h2 className="display text-2xl font-bold">{title}</h2>
          {hint && <p className="mt-1 text-sm text-muted">{hint}</p>}
        </div>
        <AdminButton onClick={add}>
          <Plus aria-hidden className="size-4" /> Add {noun}
        </AdminButton>
      </div>
      {entries.length ? (
        <ol className="space-y-2.5">
          {entries.map((entry, i) => (
            <ItemCard
              key={entry.row.id}
              table={table}
              entry={entry}
              index={i}
              total={savedCount}
              busy={busy}
              onSaved={(row) =>
                setEntries((all) =>
                  all.map((other) =>
                    other.row.id === row.id
                      ? { row: { ...row, sort_order: other.row.sort_order } }
                      : other,
                  ),
                )
              }
              onRemove={() => remove(entry)}
              onMove={(step) => move(i, step)}
            />
          ))}
        </ol>
      ) : (
        <p className="rounded-2xl border border-dashed border-white/15 p-6 text-center text-sm text-muted">
          Nothing here yet. Add your first {noun}.
        </p>
      )}
    </section>
  );
}
