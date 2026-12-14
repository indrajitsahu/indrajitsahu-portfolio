import "server-only";
import { createClient, type SupabaseClient } from "@supabase/supabase-js";
import { PHASE_PRODUCTION_BUILD } from "next/constants";
import { cache } from "react";
import type { IconNode } from "@/components/ui/Icon";
import { defaultContent } from "@/data/default-content";
import { storagePrefix, type Content, type ListTable } from "./content-schema";
import iconNodes from "./icon-nodes.json";

const url = process.env.NEXT_PUBLIC_SUPABASE_URL;
const anonKey = process.env.NEXT_PUBLIC_SUPABASE_ANON_KEY;

const listTables = Object.keys(defaultContent).filter(
  (table) => table !== "site_profile",
) as ListTable[];

/** The first seed.sql saved this path, so databases set up with it still point here. */
const OLD_PLACEHOLDER = "/images/profile-placeholder.svg";

/** Every table in display order, or null before seed.sql has run. The admin also gets hidden rows. */
export async function readContent(supabase: SupabaseClient): Promise<Content | null> {
  const [profile, ...lists] = await Promise.all([
    supabase.from("site_profile").select("*").maybeSingle(),
    ...listTables.map((table) => supabase.from(table).select("*").order("sort_order")),
  ]);
  const failed = [profile, ...lists].find((result) => result.error);
  if (failed) throw new Error(`Supabase: ${failed.error!.message}`);
  if (!profile.data) return null;
  if (profile.data.profile_image_url === OLD_PLACEHOLDER) {
    profile.data.profile_image_url = defaultContent.site_profile.profile_image_url;
  }
  return {
    site_profile: profile.data,
    ...Object.fromEntries(listTables.map((table, i) => [table, lists[i].data])),
  } as Content;
}

let lastGood: Content | null = null;

/**
 * Site content from Supabase, or portfolio.ts when Supabase is not set up.
 * During an outage this returns the last content it read. A new server instance has none, so it
 * throws: Next.js then keeps serving the last good page instead of replacing your edits with the
 * defaults. Builds use the defaults, so they never fail.
 */
export const getContent = cache(async (): Promise<Content> => {
  if (!url || !anonKey) return defaultContent;
  try {
    const content = await readContent(
      createClient(url, anonKey, { auth: { persistSession: false } }),
    );
    if (content) return (lastGood = content);
    console.warn("Supabase has no site_profile row yet. Run supabase/seed.sql. Using portfolio.ts.");
  } catch (error) {
    if (lastGood) {
      console.error("Supabase is unreachable. Showing the last content read.", error);
      return lastGood;
    }
    if (process.env.NEXT_PHASE !== PHASE_PRODUCTION_BUILD) throw error;
    console.warn("Supabase is unreachable during the build. Using portfolio.ts.", error);
  }
  return defaultContent;
});

/** Swaps each icon_name for the shapes to draw, or null when there is none. */
export function withIcons<T extends { icon_name: string }>(rows: T[]) {
  return rows.map((row) => ({
    ...row,
    icon: ((iconNodes as unknown as Record<string, IconNode>)[row.icon_name] ?? null) as IconNode | null,
  }));
}
export type WithIcon<T> = T & { icon: IconNode | null };

/** Browsers ignore the download attribute across sites, so Supabase sets the file name instead. */
export function resumeLink({ resume_url, name }: Content["site_profile"]) {
  const fileName = `${name.replace(/\s+/g, "_")}_Resume.pdf`;
  return {
    fileName,
    href: resume_url.startsWith(storagePrefix)
      ? `${resume_url}?download=${encodeURIComponent(fileName)}`
      : resume_url,
  };
}
