import { z } from "zod";

/**
 * One schema per Supabase table. Admin saves are validated with these on the server,
 * and every content type on the site is inferred from them.
 * Keep in step with supabase/schema.sql.
 */

export const colorKeys = ["orange", "green", "purple", "red", "dark", "white"] as const;
export const designKeys = ["solid", "glass", "split", "minimal"] as const;
export const mockupKeys = ["pipeline", "modernize", "plugins", "agent"] as const;
export const categoryKeys = ["ai-fullstack", "backend-cloud"] as const;

const text = (max = 200) => z.string().trim().max(max, `Keep it under ${max} characters`);
const required = (max = 200) => text(max).min(1, "Required");
const list = (max = 40, length = 600) => z.array(required(length)).max(max);

// No javascript: or data: links can be stored.
const link = text(500).refine(
  (value) => value === "" || /^(https?:\/\/|mailto:|tel:|#|\/(?!\/))/i.test(value),
  "Start with https://, mailto:, tel:, / or #",
);

export const STORAGE_BUCKET = "portfolio-assets";
export const storagePrefix = `${process.env.NEXT_PUBLIC_SUPABASE_URL}/storage/v1/object/public/${STORAGE_BUCKET}/`;

// next/image refuses hosts it does not know, so one bad address would break the page.
const image = text(500).refine(
  (value) =>
    value === "" ||
    /^\/(?!\/)/.test(value) ||
    value.startsWith(storagePrefix) ||
    value.startsWith("https://github.githubassets.com/"),
  "Upload an image, or use a path on this site such as /images/photo.jpg",
);

const date = z.iso.date("Pick a date");
const color = z.enum(colorKeys);
const design = z.enum(designKeys);
const item = { id: z.uuid(), sort_order: z.number().int().min(0).max(10000) };
const metric = z.object({ value: required(20), label: required(80), color });

export const schemas = {
  site_profile: z.object({
    id: z.literal(1),
    name: required(80),
    role: required(80),
    focus: text(120),
    headline_top: required(16),
    headline_bottom: required(16),
    bio: required(600),
    location: required(80),
    email: z.email("Enter a valid email"),
    phone: text(30),
    status_text: text(60),
    is_available: z.boolean(),
    experience_start_date: date,
    profile_image_url: image,
    resume_url: link,
    contact_intro: text(400),
    doodle_text: text(80),
    footer_name: required(80),
  }),
  hero_stats: z.object({ ...item, label: required(60), value: required(20), accent_color: color }),
  bento_cards: z.object({
    ...item,
    title: required(80),
    subtitle: text(100),
    link_url: link,
    design_preset: design,
    color_preset: color,
    icon_name: text(40),
  }),
  featured_projects: z.object({
    ...item,
    title: required(80),
    subtitle: text(80),
    description: required(240),
    problem: text(1500),
    /** One point per line. */
    architecture: text(3000),
    outcomes: list(12),
    impact_metric: text(20),
    impact_label: text(80),
    extra_metrics: z.array(metric).max(6),
    tech_tags: list(20, 40),
    categories: z.array(z.enum(categoryKeys)).max(categoryKeys.length),
    cover_image_url: image,
    mockup_preset: z.enum(mockupKeys),
    design_preset: design,
    color_preset: color,
    live_url: link,
    github_url: link,
    is_visible: z.boolean(),
  }),
  github_repo_overrides: z.object({
    repo_name: z.string().regex(/^[\w.-]{1,100}$/),
    custom_title: text(100),
    custom_description: text(400),
    is_hidden: z.boolean(),
    is_pinned: z.boolean(),
    /** Null keeps the default order, by last update. */
    sort_order: item.sort_order.nullable(),
  }),
  github_achievements: z.object({
    ...item,
    title: required(60),
    /** Empty tier and badge are filled in from GitHub when it lists the same title. */
    tier: text(10),
    description: text(200),
    icon_name: text(40),
    color_preset: color,
    badge_url: image,
  }),
  experiences: z.object({
    ...item,
    company: required(80),
    client_name: text(80),
    role: required(80),
    location: text(80),
    start_date: date,
    end_date: date.nullable(),
    is_current: z.boolean(),
    summary: text(400),
    color_preset: color,
    impact_metrics: z.array(metric).max(8),
    tech_tags: list(30, 40),
    /** **Double asterisks** make text bold. */
    bullets: list(20),
  }),
  skill_categories: z.object({
    ...item,
    name: required(60),
    icon_name: text(40),
    color_preset: color,
    skills: list(40, 40),
  }),
  impact_cards: z.object({
    ...item,
    metric: required(20),
    label: required(60),
    subtext: text(120),
    color_preset: color,
    icon_name: text(40),
  }),
  certifications: z.object({
    ...item,
    title: required(120),
    issuer: required(80),
    date_label: text(40),
    credential_url: link,
    icon_name: text(40),
  }),
  education: z.object({
    ...item,
    institution: required(120),
    degree: required(120),
    period: text(60),
    /** The first word is shown large, the rest small: "8/10 CGPA". */
    score: text(40),
    coursework: list(30, 60),
  }),
  social_links: z.object({
    ...item,
    platform: required(40),
    label: required(60),
    url: link.min(1, "Required"),
    icon_name: required(40),
    is_visible: z.boolean(),
  }),
};

export type Table = keyof typeof schemas;
export type ListTable = Exclude<Table, "site_profile">;
export type Row<T extends Table> = z.infer<(typeof schemas)[T]>;
export type Content = { site_profile: Row<"site_profile"> } & {
  [T in ListTable]: Row<T>[];
};
export type ColorPreset = (typeof colorKeys)[number];

export const primaryKey = (table: Table) => (table === "github_repo_overrides" ? "repo_name" : "id");
