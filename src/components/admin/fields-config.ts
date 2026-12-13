import {
  CATEGORY_PRESETS,
  DESIGN_PRESETS,
  MOCKUP_PRESETS,
  PLATFORM_PRESETS,
} from "@/lib/admin-presets";
import type { ListTable, Row } from "@/lib/content-schema";

export interface Field {
  name: string;
  label: string;
  kind:
    | "text"
    | "textarea"
    | "date"
    | "toggle"
    | "tags"
    | "lines"
    | "metrics"
    | "color"
    | "select"
    | "multi"
    | "icon"
    | "image";
  hint?: string;
  /** Half width on larger screens. */
  half?: boolean;
  /** Date fields that may be empty, icon fields that allow "none". */
  optional?: boolean;
  options?: Record<string, string>;
}

export type EditorTable = Exclude<ListTable, "github_repo_overrides">;

interface ListConfig<T extends EditorTable> {
  title: string;
  /** Singular, for buttons: "Add project". */
  noun: string;
  hint?: string;
  /** Fields shown on a collapsed row. */
  heading: keyof Row<T> & string;
  detail: keyof Row<T> & string;
  fields: (Field & { name: keyof Row<T> & string })[];
  blank: Omit<Row<T>, "id" | "sort_order">;
}

const color = { name: "color_preset", label: "Color", kind: "color" } as const;
const icon = { name: "icon_name", label: "Icon", kind: "icon" } as const;

export const profileFields: (Field & { name: keyof Row<"site_profile"> })[] = [
  { name: "name", label: "Name", kind: "text", half: true, hint: "The footer shows the first word in giant letters." },
  { name: "role", label: "Role", kind: "text", half: true },
  { name: "focus", label: "Focus", kind: "text", half: true, hint: "Second line under your name." },
  { name: "location", label: "Location", kind: "text", half: true },
  { name: "headline_top", label: "Headline, first line", kind: "text", half: true },
  { name: "headline_bottom", label: "Headline, second line", kind: "text", half: true },
  { name: "bio", label: "Bio", kind: "textarea" },
  { name: "status_text", label: "Status pill", kind: "text", half: true },
  { name: "is_available", label: "Available for work", kind: "toggle", half: true, hint: "Green and pulsing when on, red when off." },
  { name: "experience_start_date", label: "Experience start date", kind: "date", half: true },
  { name: "email", label: "Email", kind: "text", half: true, hint: "Shown in Contact. The email icon is under Links." },
  { name: "phone", label: "Phone", kind: "text", half: true },
  { name: "footer_name", label: "Footer name", kind: "text", half: true },
  { name: "doodle_text", label: "Footer doodle", kind: "text", hint: "The ♥ character becomes the drawn heart." },
  { name: "contact_intro", label: "Contact intro", kind: "textarea" },
];

export const lists: { [T in EditorTable]: ListConfig<T> } = {
  hero_stats: {
    title: "Hero stats",
    noun: "stat",
    hint: "Years of experience is always first and counts itself.",
    heading: "value",
    detail: "label",
    fields: [
      { name: "value", label: "Value", kind: "text", half: true, hint: "70%, $3,000, 4x" },
      { name: "label", label: "Label", kind: "text", half: true },
      { name: "accent_color", label: "Color", kind: "color" },
    ],
    blank: { value: "", label: "", accent_color: "white" },
  },
  bento_cards: {
    title: "Bento cards",
    noun: "card",
    heading: "title",
    detail: "subtitle",
    fields: [
      { name: "title", label: "Title", kind: "text" },
      { name: "subtitle", label: "Subtitle", kind: "text", half: true },
      { name: "link_url", label: "Link", kind: "text", half: true, hint: "#projects, /page or https://" },
      { name: "design_preset", label: "Design", kind: "select", options: DESIGN_PRESETS },
      color,
      icon,
    ],
    blank: {
      title: "",
      subtitle: "",
      link_url: "#projects",
      design_preset: "solid",
      color_preset: "orange",
      icon_name: "Sparkles",
    },
  },
  featured_projects: {
    title: "Featured projects",
    noun: "project",
    heading: "title",
    detail: "subtitle",
    fields: [
      { name: "title", label: "Title", kind: "text", half: true },
      { name: "subtitle", label: "Subtitle", kind: "text", half: true, hint: "Company or client" },
      { name: "is_visible", label: "Visible on the site", kind: "toggle" },
      { name: "description", label: "Card description", kind: "textarea", hint: "About 80 characters looks best." },
      { name: "impact_metric", label: "Main metric", kind: "text", half: true, hint: "75%" },
      { name: "impact_label", label: "Main metric label", kind: "text", half: true },
      { name: "extra_metrics", label: "More metrics", kind: "metrics" },
      { name: "problem", label: "Problem", kind: "textarea" },
      { name: "architecture", label: "Architecture", kind: "textarea", hint: "One point per line." },
      { name: "outcomes", label: "Impact points", kind: "lines" },
      { name: "tech_tags", label: "Tech tags", kind: "tags", hint: "The card shows the first four." },
      { name: "categories", label: "Filters", kind: "multi", options: CATEGORY_PRESETS },
      { name: "cover_image_url", label: "Cover image", kind: "image", hint: "Replaces the mockup below." },
      { name: "mockup_preset", label: "Mockup", kind: "select", options: MOCKUP_PRESETS },
      { name: "design_preset", label: "Design", kind: "select", options: DESIGN_PRESETS },
      color,
      { name: "live_url", label: "Live URL", kind: "text", half: true },
      { name: "github_url", label: "GitHub URL", kind: "text", half: true },
    ],
    blank: {
      title: "",
      subtitle: "",
      description: "",
      problem: "",
      architecture: "",
      outcomes: [],
      impact_metric: "",
      impact_label: "",
      extra_metrics: [],
      tech_tags: [],
      categories: ["ai-fullstack"],
      cover_image_url: "",
      mockup_preset: "agent",
      design_preset: "split",
      color_preset: "orange",
      live_url: "",
      github_url: "",
      is_visible: true,
    },
  },
  github_achievements: {
    title: "GitHub achievements",
    noun: "achievement",
    hint: "Use GitHub's exact title and the tier and badge image stay in sync on their own.",
    heading: "title",
    detail: "description",
    fields: [
      { name: "title", label: "Title", kind: "text", half: true },
      { name: "tier", label: "Tier", kind: "text", half: true, hint: "Empty uses GitHub's, such as x2." },
      { name: "description", label: "Description", kind: "text" },
      { name: "badge_url", label: "Badge image", kind: "text", hint: "Empty uses GitHub's artwork, then the icon." },
      color,
      icon,
    ],
    blank: {
      title: "",
      tier: "",
      description: "",
      icon_name: "Award",
      color_preset: "purple",
      badge_url: "",
    },
  },
  experiences: {
    title: "Experience",
    noun: "company",
    heading: "company",
    detail: "role",
    fields: [
      { name: "company", label: "Company", kind: "text", half: true },
      { name: "client_name", label: "Client", kind: "text", half: true },
      { name: "role", label: "Role", kind: "text", half: true },
      { name: "location", label: "Location", kind: "text", half: true },
      { name: "start_date", label: "Start date", kind: "date", half: true },
      { name: "end_date", label: "End date", kind: "date", half: true, optional: true },
      { name: "is_current", label: "I work here now", kind: "toggle", hint: "Shows Present instead of the end date." },
      { name: "summary", label: "Summary", kind: "textarea" },
      { name: "impact_metrics", label: "Impact metrics", kind: "metrics" },
      { name: "tech_tags", label: "Technologies", kind: "tags" },
      { name: "bullets", label: "Role points", kind: "lines", hint: "Put **asterisks** around words to make them bold." },
      color,
    ],
    blank: {
      company: "",
      client_name: "",
      role: "Software Engineer",
      location: "",
      start_date: "",
      end_date: null,
      is_current: false,
      summary: "",
      color_preset: "orange",
      impact_metrics: [],
      tech_tags: [],
      bullets: [],
    },
  },
  skill_categories: {
    title: "Skill categories",
    noun: "category",
    heading: "name",
    detail: "skills",
    fields: [
      { name: "name", label: "Name", kind: "text" },
      { name: "skills", label: "Skills", kind: "tags" },
      color,
      icon,
    ],
    blank: { name: "", icon_name: "Code", color_preset: "orange", skills: [] },
  },
  impact_cards: {
    title: "Impact cards",
    noun: "impact card",
    heading: "metric",
    detail: "label",
    fields: [
      { name: "metric", label: "Metric", kind: "text", half: true },
      { name: "label", label: "Label", kind: "text", half: true },
      { name: "subtext", label: "Subtext", kind: "text" },
      color,
      { ...icon, optional: true },
    ],
    blank: { metric: "", label: "", subtext: "", color_preset: "green", icon_name: "" },
  },
  certifications: {
    title: "Certifications",
    noun: "certification",
    heading: "title",
    detail: "issuer",
    fields: [
      { name: "title", label: "Title", kind: "text" },
      { name: "issuer", label: "Issuer", kind: "text", half: true },
      { name: "date_label", label: "Date", kind: "text", half: true, hint: "Mar 2025" },
      { name: "credential_url", label: "Credential URL", kind: "text" },
      { ...icon, optional: true },
    ],
    blank: { title: "", issuer: "", date_label: "", credential_url: "", icon_name: "" },
  },
  education: {
    title: "Education",
    noun: "degree",
    heading: "degree",
    detail: "institution",
    fields: [
      { name: "degree", label: "Degree or course", kind: "text" },
      { name: "institution", label: "Institution", kind: "text" },
      { name: "period", label: "Period", kind: "text", half: true, hint: "Aug 2019 - Aug 2023" },
      { name: "score", label: "Score", kind: "text", half: true, hint: "8/10 CGPA. The first word is shown large." },
      { name: "coursework", label: "Coursework", kind: "tags" },
    ],
    blank: { degree: "", institution: "", period: "", score: "", coursework: [] },
  },
  social_links: {
    title: "Links",
    noun: "link",
    hint: "Shown on your profile card and in the contact section.",
    heading: "label",
    detail: "url",
    fields: [
      { name: "label", label: "Label", kind: "text", half: true },
      { name: "url", label: "URL", kind: "text", half: true, hint: "https://, mailto: or tel:" },
      { name: "platform", label: "Platform", kind: "select", options: PLATFORM_PRESETS },
      { name: "is_visible", label: "Visible on the site", kind: "toggle" },
      icon,
    ],
    blank: { platform: "custom", label: "", url: "", icon_name: "Link", is_visible: true },
  },
};
