"use client";

import { useState, useTransition, type FormEvent, type ReactNode } from "react";
import { requestPasswordReset, setPassword, signIn } from "@/app/admin-indrajit/actions";
import { AdminButton, inputClass } from "./ui";

export function AuthCard({ title, children }: { title: string; children: ReactNode }) {
  return (
    <main className="grid min-h-svh place-items-center p-5">
      <div className="w-full max-w-sm rounded-2xl border border-white/10 bg-surface p-6 sm:p-7">
        <h1 className="display text-3xl">{title}</h1>
        {children}
      </div>
    </main>
  );
}

const label = "grid gap-1.5 text-sm font-medium";

function Message({ text, bad }: { text: string; bad?: boolean }) {
  return (
    <p role="status" className={`text-sm leading-relaxed ${bad ? "text-red" : "text-green"}`}>
      {text}
    </p>
  );
}

export function LoginForm() {
  const [forgot, setForgot] = useState(false);
  const [email, setEmail] = useState("");
  const [message, setMessage] = useState<{ text: string; bad?: boolean } | null>(null);
  const [busy, startSending] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const password = new FormData(event.currentTarget).get("password");
    setMessage(null);
    startSending(async () => {
      const result = forgot ? await requestPasswordReset(email) : await signIn({ email, password });
      // A successful sign-in redirects, so it returns nothing.
      if (!result) return;
      setMessage(
        result.ok
          ? { text: "If that is the admin address, a reset link is on its way. Open it in this browser." }
          : { text: result.error, bad: true },
      );
    });
  }

  return (
    <AuthCard title={forgot ? "Reset password" : "Admin sign in"}>
      <form onSubmit={submit} className="mt-6 grid gap-4">
        <label className={label}>
          Email
          <input
            name="email"
            type="email"
            autoComplete="username"
            required
            value={email}
            onChange={(event) => setEmail(event.target.value)}
            className={inputClass}
          />
        </label>
        {!forgot && (
          <label className={label}>
            Password
            <input name="password" type="password" autoComplete="current-password" required className={inputClass} />
          </label>
        )}
        {message && <Message {...message} />}
        <AdminButton type="submit" look="primary" disabled={busy}>
          {busy ? "One moment..." : forgot ? "Email me a reset link" : "Sign in"}
        </AdminButton>
        <AdminButton
          look="quiet"
          onClick={() => {
            setForgot(!forgot);
            setMessage(null);
          }}
        >
          {forgot ? "Back to sign in" : "Forgot password?"}
        </AdminButton>
      </form>
    </AuthCard>
  );
}

export function NewPasswordForm({ code }: { code: string | null }) {
  const [error, setError] = useState("");
  const [busy, startSaving] = useTransition();

  function submit(event: FormEvent<HTMLFormElement>) {
    event.preventDefault();
    const data = new FormData(event.currentTarget);
    if (data.get("password") !== data.get("repeat")) return setError("The two passwords do not match.");
    setError("");
    startSaving(async () => {
      const result = await setPassword(code, data.get("password"));
      if (result && !result.ok) setError(result.error);
    });
  }

  return (
    <form onSubmit={submit} className="mt-6 grid gap-4">
      <label className={label}>
        New password
        <input name="password" type="password" autoComplete="new-password" minLength={12} maxLength={72} required className={inputClass} />
        <span className="text-xs font-normal text-muted">At least 12 characters</span>
      </label>
      <label className={label}>
        Repeat it
        <input name="repeat" type="password" autoComplete="new-password" required className={inputClass} />
      </label>
      {error && <Message text={error} bad />}
      <AdminButton type="submit" look="primary" disabled={busy}>
        {busy ? "Saving..." : "Save password"}
      </AdminButton>
    </form>
  );
}
