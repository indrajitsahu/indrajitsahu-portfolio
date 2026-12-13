"use server";

import { revalidatePath } from "next/cache";
import { headers } from "next/headers";
import { redirect } from "next/navigation";
import { z } from "zod";
import { site } from "@/data/portfolio";
import {
  primaryKey,
  schemas,
  STORAGE_BUCKET,
  storagePrefix,
  type Row,
  type Table,
} from "@/lib/content-schema";
import { fetchGitHub } from "@/lib/github";
import { ADMIN_PATH, adminReady, getAdmin, getSupabase, isAdminEmail } from "@/lib/supabase-admin";
import { clearThrottle, isThrottled } from "@/lib/throttle";

export type Result<T = null> = { ok: true; data: T } | { ok: false; error: string };
type Supabase = Awaited<ReturnType<typeof getSupabase>>;

const fail = (error: string) => ({ ok: false, error }) as const;
const done = { ok: true, data: null } as const;
const TOO_MANY = fail("Too many attempts. Try again in 15 minutes.");
const NOT_READY = fail("Supabase is not set up yet. See ADMIN_SETUP.md.");

async function visitorIp() {
  const list = await headers();
  return list.get("x-real-ip") ?? list.get("x-forwarded-for")?.split(",")[0].trim() ?? "local";
}

// --- Signing in ---

const credentials = z.object({ email: z.email(), password: z.string().min(1).max(200) });

export async function signIn(input: unknown): Promise<Result> {
  if (!adminReady) return NOT_READY;
  const key = `sign-in:${await visitorIp()}`;
  if (isThrottled(key, 5)) return TOO_MANY;
  const wrong = fail("Wrong email or password.");
  const parsed = credentials.safeParse(input);
  if (!parsed.success || !isAdminEmail(parsed.data.email)) return wrong;

  const supabase = await getSupabase();
  const { error } = await supabase.auth.signInWithPassword(parsed.data);
  if (error) {
    // 4xx means the password was refused. Anything else is an outage, not a wrong password.
    if (error.status && error.status < 500 && error.status !== 429) return wrong;
    console.error("Admin sign-in failed:", error);
    return fail("Could not reach Supabase. Try again in a moment.");
  }
  clearThrottle(key);
  redirect(ADMIN_PATH);
}

export async function signOut() {
  if (adminReady) await (await getSupabase()).auth.signOut({ scope: "local" });
  redirect(ADMIN_PATH);
}

export async function requestPasswordReset(email: unknown): Promise<Result> {
  if (!adminReady) return NOT_READY;
  if (isThrottled(`reset:${await visitorIp()}`, 3)) return TOO_MANY;
  // Same answer for every address, so this does not reveal which one is the admin.
  if (typeof email === "string" && isAdminEmail(email.trim())) {
    const supabase = await getSupabase();
    const { error } = await supabase.auth.resetPasswordForEmail(email.trim(), {
      redirectTo: new URL(`${ADMIN_PATH}/reset-password`, site.url).toString(),
    });
    if (error) console.error("Password reset email failed:", error);
  }
  return done;
}

const newPassword = z
  .string()
  .min(12, "Use at least 12 characters")
  .max(72, "Use at most 72 characters");

/** Exchanges the emailed one-time code for a session, then changes the password. */
export async function setPassword(code: string | null, password: unknown): Promise<Result> {
  if (!adminReady) return NOT_READY;
  if (isThrottled(`new-password:${await visitorIp()}`, 10)) return TOO_MANY;
  const parsed = newPassword.safeParse(password);
  if (!parsed.success) return fail(parsed.error.issues[0].message);

  const supabase = await getSupabase();
  // On a second try the code is already spent, but the first one left a session.
  if (typeof code === "string" && code) await supabase.auth.exchangeCodeForSession(code);
  const { data } = await supabase.auth.getUser();
  if (!isAdminEmail(data.user?.email)) {
    return fail("This link has expired or was opened in another browser. Request a new one.");
  }
  const { error } = await supabase.auth.updateUser({ password: parsed.data });
  if (error) return fail(error.message);
  await supabase.auth.signOut({ scope: "others" });
  redirect(ADMIN_PATH);
}

// --- Content ---

/** Every change goes through here: checks the admin first, republishes the site after. */
async function publish<T>(
  change: (supabase: Supabase) => Promise<T | { error: string }>,
): Promise<Result<T>> {
  const supabase = await getAdmin();
  if (!supabase) return fail("Your session has ended. Sign in again.");
  try {
    const result = await change(supabase);
    if (result && typeof result === "object" && "error" in result) return fail(result.error as string);
    revalidatePath("/");
    revalidatePath("/opengraph-image");
    return { ok: true, data: result as T };
  } catch (error) {
    console.error("Admin change failed:", error);
    return fail("Could not save. Check the server log, then try again.");
  }
}

const isTable = (value: unknown): value is Table =>
  typeof value === "string" && Object.hasOwn(schemas, value);

function issueText(error: z.ZodError) {
  const { path, message } = error.issues[0];
  const field = path.map((part) => (typeof part === "number" ? part + 1 : part)).join(" ");
  return `${field.replaceAll("_", " ")}: ${message}`;
}

/** Deletes a replaced or unused upload. Files outside our bucket are left alone. */
async function removeUpload(supabase: Supabase, url?: string | null) {
  if (!url?.startsWith(storagePrefix)) return;
  const { error } = await supabase.storage
    .from(STORAGE_BUCKET)
    .remove([url.slice(storagePrefix.length)]);
  if (error) console.warn("Could not delete the old file:", error);
}

async function currentCover(supabase: Supabase, id: string): Promise<string | undefined> {
  const { data } = await supabase
    .from("featured_projects")
    .select("cover_image_url")
    .eq("id", id)
    .maybeSingle();
  return data?.cover_image_url;
}

export async function saveItem(table: unknown, input: unknown): Promise<Result> {
  return publish(async (supabase) => {
    if (!isTable(table)) return { error: "Unknown content type." };
    const parsed = schemas[table].safeParse(input);
    if (!parsed.success) return { error: issueText(parsed.error) };

    const project =
      table === "featured_projects" ? (parsed.data as Row<"featured_projects">) : null;
    const oldCover = project && (await currentCover(supabase, project.id));
    const { error } = await supabase.from(table).upsert(parsed.data as never);
    if (error) throw error;
    if (project && oldCover !== project.cover_image_url) await removeUpload(supabase, oldCover);
    return null;
  });
}

export async function deleteItem(table: unknown, id: unknown): Promise<Result> {
  return publish(async (supabase) => {
    const key = z.uuid().safeParse(id);
    if (!isTable(table) || primaryKey(table) !== "id" || table === "site_profile" || !key.success) {
      return { error: "Unknown item." };
    }
    const cover = table === "featured_projects" && (await currentCover(supabase, key.data));
    const { error } = await supabase.from(table).delete().eq("id", key.data);
    if (error) throw error;
    if (cover) await removeUpload(supabase, cover);
    return null;
  });
}

/** Saves the order of a list: ids from first to last. */
export async function reorderItems(table: unknown, ids: unknown): Promise<Result> {
  return publish(async (supabase) => {
    const keys = z.array(z.uuid()).max(200).safeParse(ids);
    if (!isTable(table) || primaryKey(table) !== "id" || table === "site_profile" || !keys.success) {
      return { error: "Unknown list." };
    }
    const results = await Promise.all(
      keys.data.map((id, sort_order) => supabase.from(table).update({ sort_order }).eq("id", id)),
    );
    const failed = results.find((result) => result.error);
    if (failed) throw failed.error;
    return null;
  });
}

// --- GitHub ---

export async function saveRepoOverrides(input: unknown): Promise<Result> {
  return publish(async (supabase) => {
    const parsed = z.array(schemas.github_repo_overrides).min(1).max(200).safeParse(input);
    if (!parsed.success) return { error: issueText(parsed.error) };
    const { error } = await supabase.from("github_repo_overrides").upsert(parsed.data);
    if (error) throw error;
    return null;
  });
}

/** Fetches repos and badges from GitHub now, skipping every cache. */
export async function refreshGitHub(): Promise<Result<Awaited<ReturnType<typeof fetchGitHub>>>> {
  return publish(async () => {
    const data = await fetchGitHub(true);
    if (!data.repos) return { error: "GitHub did not answer. Its hourly limit may be used up." };
    return data;
  });
}

// --- Uploads ---

const MB = 1024 * 1024;
const images = { "image/jpeg": "jpg", "image/png": "png", "image/webp": "webp" };
const uploadRules = {
  resume: { types: { "application/pdf": "pdf" } as Record<string, string>, max: 5 * MB },
  photo: { types: images as Record<string, string>, max: 4 * MB },
  cover: { types: images as Record<string, string>, max: 4 * MB },
};
export type UploadKind = keyof typeof uploadRules;

const isUploadKind = (value: unknown): value is UploadKind =>
  typeof value === "string" && Object.hasOwn(uploadRules, value);

/** Reads the type from the file's first bytes. Names and headers can lie. */
function sniff(bytes: Uint8Array): string | null {
  const ascii = (from: number, to: number) => String.fromCharCode(...bytes.slice(from, to));
  if (ascii(0, 5) === "%PDF-") return "pdf";
  if (bytes[0] === 0xff && bytes[1] === 0xd8 && bytes[2] === 0xff) return "jpg";
  if (bytes[0] === 0x89 && ascii(1, 4) === "PNG") return "png";
  if (ascii(0, 4) === "RIFF" && ascii(8, 12) === "WEBP") return "webp";
  return null;
}

/**
 * Step 1: returns a one-time address for the browser to send the file to.
 * Files skip our server because Vercel refuses request bodies over 4.5 MB.
 */
export async function startUpload(
  kind: unknown,
  file: { type: string; size: number },
): Promise<Result<{ path: string; uploadUrl: string }>> {
  const supabase = await getAdmin();
  if (!supabase) return fail("Your session has ended. Sign in again.");
  if (!isUploadKind(kind)) return fail("Unknown upload.");
  const { types, max } = uploadRules[kind];
  if (!Object.hasOwn(types, file.type)) {
    return fail(kind === "resume" ? "The resume must be a PDF." : "Use a JPG, PNG or WebP image.");
  }
  if (!(file.size > 0 && file.size <= max)) return fail(`The limit is ${max / MB} MB.`);

  const path = `${kind}/${crypto.randomUUID()}.${types[file.type]}`;
  const { data, error } = await supabase.storage.from(STORAGE_BUCKET).createSignedUploadUrl(path);
  if (error) {
    console.error("Could not start the upload:", error);
    return fail("Supabase refused the upload. Was schema.sql run?");
  }
  return { ok: true, data: { path, uploadUrl: data.signedUrl } };
}

/** Step 2: checks the stored file itself. A new resume or photo goes live at once. */
export async function finishUpload(kind: unknown, path: unknown): Promise<Result<string>> {
  return publish<string>(async (supabase) => {
    if (
      !isUploadKind(kind) ||
      typeof path !== "string" ||
      !new RegExp(`^${kind}/[0-9a-f-]{36}\\.[a-z]+$`).test(path)
    ) {
      return { error: "Unknown upload." };
    }
    const { data: file, error } = await supabase.storage.from(STORAGE_BUCKET).download(path);
    if (error) throw error;
    const url = storagePrefix + path;
    const actual = sniff(new Uint8Array(await file.slice(0, 16).arrayBuffer()));
    if (file.size > uploadRules[kind].max || actual !== path.split(".").pop()) {
      await removeUpload(supabase, url);
      return { error: "That file is too large, or is not what its name says." };
    }
    if (kind === "cover") return url;

    const column = kind === "resume" ? "resume_url" : "profile_image_url";
    const { data: before } = await supabase.from("site_profile").select("*").eq("id", 1).single();
    const update = await supabase
      .from("site_profile")
      .update({ [column]: url })
      .eq("id", 1)
      .select("id")
      .single();
    if (update.error) throw update.error;
    await removeUpload(supabase, before?.[column]);
    return url;
  });
}
