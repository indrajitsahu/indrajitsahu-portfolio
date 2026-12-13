"use client";

import { AnimatePresence, motion } from "framer-motion";
import { Check, Copy, Phone } from "lucide-react";
import { useEffect, useState, type FormEvent } from "react";
import { Button, tactile } from "@/components/ui/Button";
import { Reveal } from "@/components/ui/Reveal";
import { SectionHeading } from "@/components/ui/SectionHeading";
import { SocialLinks, type Social } from "@/components/ui/SocialLinks";
import { contact } from "@/data/portfolio";
import type { Row } from "@/lib/content-schema";

type Status = "idle" | "sending" | "sent" | "drafted" | "error";

const statusText: Record<Status, string> = {
  idle: "",
  sending: "",
  sent: "Message sent. I'll get back to you soon.",
  drafted: "Your email app should open with the message filled in. Press send there to finish.",
  error: "That didn't go through. Please use the email address above instead.",
};

const field =
  "w-full rounded-xl border border-line bg-page px-4 py-3 text-base text-white placeholder:text-muted/70 transition-colors hover:border-white/20 focus:border-orange focus:outline-none";

interface Props {
  profile: Row<"site_profile">;
  socials: Social[];
  resume: { href: string; fileName: string };
}

export function Contact({ profile, socials, resume }: Props) {
  const [status, setStatus] = useState<Status>("idle");
  const [toast, setToast] = useState("");

  useEffect(() => {
    if (!toast) return;
    const timer = setTimeout(() => setToast(""), 2200);
    return () => clearTimeout(timer);
  }, [toast]);

  async function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const form = event.currentTarget;
    const data = new FormData(form);

    if (!contact.formEndpoint) {
      const subject = encodeURIComponent(`Portfolio message from ${data.get("name")}`);
      const body = encodeURIComponent(`${data.get("message")}\n\n${data.get("name")}\n${data.get("email")}`);
      window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
      setStatus("drafted");
      return;
    }

    setStatus("sending");
    try {
      const response = await fetch(contact.formEndpoint, {
        method: "POST",
        headers: { Accept: "application/json" },
        body: data,
      });
      if (!response.ok) throw new Error(`Form endpoint responded ${response.status}`);
      form.reset();
      setStatus("sent");
    } catch {
      setStatus("error");
    }
  }

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(profile.email);
      setToast("Copied!");
    } catch {
      setToast("Copy blocked by your browser");
    }
  }

  const done = status === "sent" || status === "drafted";

  return (
    <section id="contact" aria-labelledby="contact-title" className="scroll-mt-24">
      <SectionHeading id="contact-title" lines={["LET'S WORK", "TOGETHER"]} />
      <Reveal>
        <p className="mt-6 max-w-[34rem] text-lg leading-relaxed text-muted">{profile.contact_intro}</p>
      </Reveal>

      <Reveal className="mt-8">
        <motion.button
          {...tactile}
          type="button"
          onClick={copyEmail}
          data-cursor-type="copy"
          data-cursor-color="orange"
          className="group flex w-full items-center justify-between gap-3 rounded-2xl border border-line bg-surface p-4 text-left tactile-dark transition-colors hover:border-orange sm:p-5"
        >
          <span className="display min-w-0 text-[clamp(1.05rem,4.6cqw,1.9rem)] leading-tight font-bold break-all">
            {profile.email}
          </span>
          <span className="inline-flex size-11 shrink-0 items-center justify-center rounded-full bg-raised transition-colors group-hover:bg-orange group-hover:text-white">
            {toast === "Copied!" ? (
              <Check aria-hidden className="size-5" />
            ) : (
              <Copy aria-hidden className="size-5" />
            )}
            <span className="sr-only">Copy email address</span>
          </span>
        </motion.button>
      </Reveal>

      <Reveal className="mt-5">
        <form
          onSubmit={submit}
          onChange={() => done && setStatus("idle")}
          className="rounded-2xl border border-line bg-surface p-5 sm:p-6"
        >
          {/* Form-filler extensions add attributes to fields before React loads, hence suppressHydrationWarning. */}
          <div className="grid gap-5 sm:grid-cols-2">
            <label className="grid gap-2 text-sm font-medium">
              Name
              <input name="name" autoComplete="name" required suppressHydrationWarning className={field} />
            </label>
            <label className="grid gap-2 text-sm font-medium">
              Email
              <input name="email" type="email" autoComplete="email" required suppressHydrationWarning className={field} />
            </label>
          </div>
          <label className="mt-5 grid gap-2 text-sm font-medium">
            Message
            <textarea name="message" rows={5} required suppressHydrationWarning className={`${field} resize-y`} />
          </label>
          <div className="mt-5 flex flex-wrap items-center gap-4">
            <Button type="submit" arrow="right" cursor="send" cursorColor="orange" disabled={status === "sending"}>
              {status === "sending" ? "Sending..." : "Send message"}
            </Button>
            <p role="status" className="min-w-0 flex-1 basis-56 text-sm leading-relaxed">
              {statusText[status] && (
                <motion.span
                  key={status}
                  initial={{ opacity: 0, x: -8 }}
                  animate={{ opacity: 1, x: 0 }}
                  className={`block ${status === "error" ? "text-red" : "text-green"}`}
                >
                  {statusText[status]}
                </motion.span>
              )}
            </p>
          </div>
        </form>
      </Reveal>

      <Reveal className="mt-6 flex flex-wrap items-center justify-between gap-4">
        <SocialLinks links={socials} theme="dark" />
        <div className="flex flex-wrap gap-3">
          <Button href={`tel:${profile.phone.replace(/\s/g, "")}`} variant="outline" cursor="call" cursorColor="white">
            <Phone aria-hidden className="size-4" />
            {profile.phone}
          </Button>
          <Button
            href={resume.href}
            download={resume.fileName}
            variant="light"
            arrow="down"
            cursor="download"
            cursorColor="orange"
          >
            Resume
          </Button>
        </div>
      </Reveal>

      <div role="status" className="pointer-events-none fixed inset-x-0 bottom-6 z-50 grid place-items-center">
        <AnimatePresence>
          {toast && (
            <motion.p
              key={toast}
              initial={{ opacity: 0, y: 20, scale: 0.92 }}
              animate={{ opacity: 1, y: 0, scale: 1 }}
              exit={{ opacity: 0, y: 12, scale: 0.96 }}
              transition={{ type: "spring", stiffness: 450, damping: 25 }}
              className="rounded-full bg-white px-5 py-3 text-sm font-semibold text-ink tactile"
            >
              {toast}
            </motion.p>
          )}
        </AnimatePresence>
      </div>
    </section>
  );
}
