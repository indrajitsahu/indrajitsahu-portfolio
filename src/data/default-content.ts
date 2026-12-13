import type { Content } from "@/lib/content-schema";
import {
  achievementDescriptions,
  achievements,
  certifications,
  contact,
  education,
  experience,
  experienceStartDate,
  featuredProjects,
  footer,
  githubAchievements,
  githubSettings,
  hero,
  pillars,
  profile,
  skillGroups,
  socials,
} from "./portfolio";

/** portfolio.ts in the shape of the Supabase tables. Used until Supabase is connected. */

/** Gives rows in a list stable ids and their order. */
function rows<T>(items: T[]) {
  return items.map((item, i) => ({
    ...item,
    id: `00000000-0000-4000-8000-${String(i + 1).padStart(12, "0")}`,
    sort_order: i,
  }));
}

const pillarIcons = { layers: "Layers", gauge: "Gauge", bot: "Bot", blocks: "Blocks" };
const skillIcons = { code: "Code", layout: "PanelsTopLeft", cloud: "Cloud", brain: "BrainCircuit" };
const socialIcons = {
  linkedin: "Linkedin",
  github: "Github",
  x: "Twitter",
  instagram: "Instagram",
  email: "Mail",
};
const badgeStyles: Record<string, { icon_name: string; color_preset: "purple" | "orange" | "green" }> = {
  Starstruck: { icon_name: "Star", color_preset: "purple" },
  "Pull Shark": { icon_name: "GitPullRequest", color_preset: "orange" },
  YOLO: { icon_name: "Zap", color_preset: "green" },
};

const months = ["Jan", "Feb", "Mar", "Apr", "May", "Jun", "Jul", "Aug", "Sep", "Oct", "Nov", "Dec"];

/** "Nov 2025" to "2025-11-01" */
function toDate(monthYear: string) {
  const [month, year] = monthYear.split(" ");
  return `${year}-${String(months.indexOf(month) + 1).padStart(2, "0")}-01`;
}

export const defaultContent: Content = {
  site_profile: {
    id: 1,
    name: profile.name,
    role: profile.role,
    focus: profile.focus,
    headline_top: hero.lines[0],
    headline_bottom: hero.lines[1],
    bio: hero.summary,
    location: profile.location,
    email: profile.email,
    phone: profile.phone,
    status_text: profile.status,
    is_available: true,
    experience_start_date: experienceStartDate,
    profile_image_url: profile.photo,
    resume_url: profile.resume,
    contact_intro: contact.intro,
    doodle_text: `${footer.doodle.before} ♥ ${footer.doodle.after}`,
    footer_name: profile.name,
  },
  hero_stats: rows(
    hero.stats.map(({ prefix, value, suffix, label }) => ({
      label,
      value: `${prefix}${value}${suffix}`,
      accent_color: "white",
    })),
  ),
  bento_cards: rows(
    pillars.map(({ title, tags, accent, icon, href }) => ({
      title,
      subtitle: tags,
      link_url: href,
      design_preset: "solid",
      color_preset: accent,
      icon_name: pillarIcons[icon],
    })),
  ),
  featured_projects: rows(
    featuredProjects.map((project) => ({
      title: project.title,
      subtitle: project.context,
      description: project.summary,
      problem: project.problem,
      architecture: project.architecture.join("\n"),
      outcomes: project.impact,
      impact_metric: project.metrics[0].value,
      impact_label: project.metrics[0].label,
      extra_metrics: project.metrics.slice(1).map((metric) => ({ ...metric, color: project.accent })),
      tech_tags: project.tags,
      categories: project.categories,
      cover_image_url: "",
      mockup_preset: project.preview,
      design_preset: "split",
      color_preset: project.accent,
      live_url: project.demo ?? "",
      github_url: project.repo ?? "",
      is_visible: true,
    })),
  ),
  github_repo_overrides: [...new Set([...githubSettings.hidden, ...githubSettings.pinned])].map(
    (name) => ({
      repo_name: name,
      custom_title: "",
      custom_description: githubSettings.descriptions[name] ?? "",
      is_hidden: githubSettings.hidden.includes(name),
      is_pinned: githubSettings.pinned.includes(name),
      sort_order: null,
    }),
  ),
  github_achievements: rows(
    githubAchievements.map(({ name, tier }) => ({
      title: name,
      tier,
      description: achievementDescriptions[name] ?? "",
      ...(badgeStyles[name] ?? { icon_name: "Award", color_preset: "red" }),
      badge_url: "",
    })),
  ),
  experiences: rows(
    experience.map((job) => {
      const [start, end] = job.period.split(" - ");
      return {
        company: job.company,
        client_name: job.client ?? "",
        role: job.role,
        location: job.location,
        start_date: toDate(start),
        end_date: end === "Present" ? null : toDate(end),
        is_current: end === "Present",
        summary: job.summary,
        color_preset: job.accent,
        impact_metrics: job.wins.map((win) => ({ ...win, color: "green" as const })),
        tech_tags: job.stack,
        bullets: job.highlights,
      };
    }),
  ),
  skill_categories: rows(
    skillGroups.map(({ title, accent, icon, skills }) => ({
      name: title,
      icon_name: skillIcons[icon],
      color_preset: accent,
      skills,
    })),
  ),
  impact_cards: rows(
    achievements.map(({ value, label, detail }) => ({
      metric: value,
      label,
      subtext: detail,
      color_preset: "green",
      icon_name: "",
    })),
  ),
  certifications: rows(
    certifications.map(({ title, provider, href }) => ({
      title,
      issuer: provider,
      date_label: "",
      credential_url: href,
      icon_name: "",
    })),
  ),
  education: rows([
    {
      institution: education.school,
      degree: education.degree,
      period: education.period,
      score: `${education.cgpa} CGPA`,
      coursework: education.coursework,
    },
  ]),
  social_links: rows(
    socials.map(({ kind, label, href }) => ({
      platform: kind,
      label,
      url: href,
      icon_name: socialIcons[kind],
      is_visible: true,
    })),
  ),
};
