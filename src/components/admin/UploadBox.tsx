"use client";

import { LoaderCircle, Upload } from "lucide-react";
import { useState } from "react";
import { finishUpload, startUpload, type UploadKind } from "@/app/admin-indrajit/actions";
import { useToast } from "./ui";

/** Drop zone and file button. The file goes straight to Supabase, then the server checks it. */
export function UploadBox({
  kind,
  label,
  onDone,
}: {
  kind: UploadKind;
  label: string;
  onDone: (url: string) => void;
}) {
  const toast = useToast();
  const [busy, setBusy] = useState(false);
  const [over, setOver] = useState(false);

  async function send(file?: File) {
    if (!file || busy) return;
    setBusy(true);
    try {
      const start = await startUpload(kind, { type: file.type, size: file.size });
      if (!start.ok) return toast({ text: start.error, bad: true });
      const put = await fetch(start.data.uploadUrl, {
        method: "PUT",
        headers: { "Content-Type": file.type },
        body: file,
      });
      if (!put.ok) return toast({ text: "The upload did not go through. Try again.", bad: true });
      const end = await finishUpload(kind, start.data.path);
      if (!end.ok) return toast({ text: end.error, bad: true });
      onDone(end.data);
      toast({ text: kind === "cover" ? "Uploaded. Save the project to publish it." : "Saved & Published!" });
    } catch {
      toast({ text: "The upload did not go through. Check your connection.", bad: true });
    } finally {
      setBusy(false);
    }
  }

  return (
    <label
      onDragOver={(event) => {
        event.preventDefault();
        setOver(true);
      }}
      onDragLeave={() => setOver(false)}
      onDrop={(event) => {
        event.preventDefault();
        setOver(false);
        send(event.dataTransfer.files[0]);
      }}
      className={`flex cursor-pointer flex-col items-center justify-center gap-2 rounded-xl border border-dashed px-4 py-6 text-center text-sm transition-colors focus-within:border-orange hover:border-white/50 ${
        over ? "border-orange bg-orange/10" : "border-white/25 bg-page"
      }`}
    >
      {busy ? (
        <LoaderCircle aria-hidden className="size-5 animate-spin" />
      ) : (
        <Upload aria-hidden className="size-5 text-orange" />
      )}
      <span className="font-semibold">{busy ? "Uploading..." : label}</span>
      <span className="text-xs text-muted">
        {kind === "resume" ? "PDF, up to 5 MB" : "JPG, PNG or WebP, up to 4 MB"}
      </span>
      <input
        type="file"
        className="sr-only"
        disabled={busy}
        accept={kind === "resume" ? "application/pdf" : "image/jpeg,image/png,image/webp"}
        onChange={(event) => {
          send(event.target.files?.[0]);
          event.target.value = "";
        }}
      />
    </label>
  );
}
