/**
 * Single source of truth for all site content.
 *
 * Common edits:
 *  - Photo:      drop a portrait in /public/images and change `profile.photo`
 *  - Resume:     replace /public/resume.pdf (keep the filename)
 *  - Socials:    edit `socials`
 *  - Projects:   add an entry to `featuredProjects`
 *  - GitHub:     tune what is shown in `githubSettings`
 *  - Form:       set `contact.formEndpoint` to a Formspree URL to skip mailto
 *
 * Wrap text in **double asterisks** inside `highlights` to emphasise it.
 */

export type Accent = "orange" | "green" | "purple" | "red";

export type ProjectCategory = "ai-fullstack" | "backend-cloud";

export const categoryLabels: Record<ProjectCategory, string> = {
  "ai-fullstack": "AI & Full-Stack",
  "backend-cloud": "Backend & Cloud",
};

export type SocialKind = "linkedin" | "github" | "x" | "instagram" | "email";

export interface Social {
  kind: SocialKind;
  label: string;
  href: string;
}

export interface FeaturedProject {
  id: string;
  title: string;
  context: string;
  /** Shown on the card; keep it to about 80 characters. */
  summary: string;
  accent: Accent;
  categories: ProjectCategory[];
  /** Which illustrated preview to show. See components/projects/ProjectPreview.tsx */
  preview: "pipeline" | "modernize" | "plugins" | "agent";
  /** The first metric is the large one on the card. */
  metrics: { value: string; label: string }[];
  tags: string[];
  problem: string;
  architecture: string[];
  impact: string[];
  repo?: string;
  demo?: string;
}

export interface Experience {
  company: string;
  client?: string;
  role: string;
  location: string;
  period: string;
  accent: Accent;
  summary: string;
  wins: { value: string; label: string }[];
  highlights: string[];
  stack: string[];
}

/** Years of experience count up from here automatically. See lib/experience.ts */
export const experienceStartDate = "2022-10-01";

export const site = {
  /** Set NEXT_PUBLIC_SITE_URL in Vercel once you have a custom domain. */
  url:
    process.env.NEXT_PUBLIC_SITE_URL ??
    (process.env.VERCEL_PROJECT_PRODUCTION_URL
      ? `https://${process.env.VERCEL_PROJECT_PRODUCTION_URL}`
      : "http://localhost:3000"),
  title: "Indrajit Sahu | Software Engineer - .NET, Cloud & Agentic AI",
  description: (years: number) =>
    `Software Engineer in Bangalore with ${years.toFixed(1)}+ years in C# and .NET Core: legacy modernization, high-performance APIs, Azure and Databricks pipelines, and agentic AI workflows.`,
};

export const profile = {
  name: "Indrajit Sahu",
  firstName: "Indrajit",
  role: "Software Engineer",
  focus: ".NET, Cloud & Agentic AI",
  location: "Bangalore, India",
  origin: "Balasore, Odisha",
  email: "indrajit93388@gmail.com",
  phone: "+91 7064728030",
  status: "Open to opportunities",
  /**
   * Swap in your real photo: save it as /public/images/profile.jpg
   * (portrait, about 720x860) and set this to "/images/profile.jpg".
   */
  photo: "/images/profile-placeholder.svg",
  photoAlt: "Portrait of Indrajit Sahu",
  /** Served from /public/resume.pdf */
  resume: "/resume.pdf",
  resumeFileName: "Indrajit_Sahu_Resume.pdf",
};

export const socials: Social[] = [
  {
    kind: "linkedin",
    label: "LinkedIn",
    href: "https://www.linkedin.com/in/indrajitsahu/",
  },
  {
    kind: "github",
    label: "GitHub",
    href: "https://github.com/indrajitsahu",
  },
  {
    kind: "x",
    label: "X (Twitter)",
    href: "https://x.com/indrajitsahu30",
  },
  {
    kind: "instagram",
    label: "Instagram",
    href: "https://www.instagram.com/hey.indrrr_/",
  },
  { kind: "email", label: "Email", href: "mailto:indrajit93388@gmail.com" },
];

export const hero = {
  lines: ["SOFTWARE", "ENGINEER"] as [string, string],
  summary:
    "I build .NET Core backends and bring legacy enterprise systems up to date. I also move heavy data pipelines to the cloud and put agentic AI to work on the repetitive parts.",
  /** The live years-of-experience counter is added in front of these. */
  stats: [
    { prefix: "", value: 70, decimals: 0, suffix: "%", label: "Upgrade effort automated" },
    { prefix: "", value: 75, decimals: 0, suffix: "%", label: "Data pipeline speedup" },
  ],
};

export const pillars: {
  title: string;
  tags: string;
  accent: Accent;
  icon: "layers" | "gauge" | "bot" | "blocks";
  href: string;
}[] = [
  {
    title: "Enterprise .NET & Legacy Modernization",
    tags: "C# / ASP.NET Core / EF Core",
    accent: "orange",
    icon: "layers",
    href: "#experience",
  },
  {
    title: "High-Performance APIs, Redis & Databricks",
    tags: "REST / Redis / Delta Lake",
    accent: "green",
    icon: "gauge",
    href: "#credentials",
  },
  {
    title: "Agentic AI, LLM Workflows & MCP",
    tags: "Claude / MCP / Python",
    accent: "purple",
    icon: "bot",
    href: "#projects",
  },
  {
    title: "Full-Stack React, Azure & CI/CD",
    tags: "React / Azure DevOps / YAML",
    accent: "red",
    icon: "blocks",
    href: "#skills",
  },
];

export const featuredProjects: FeaturedProject[] = [
  {
    id: "databricks-migration",
    title: "Azure Databricks Migration",
    context: "Odessa Technologies",
    summary:
      "On-prem processing jobs moved to Azure Databricks and Delta Lake.",
    accent: "green",
    categories: ["backend-cloud"],
    preview: "pipeline",
    metrics: [
      { value: "75%", label: "less execution time" },
      { value: "$3,000", label: "saved per month" },
      { value: "100M+", label: "rows processed" },
    ],
    tags: ["Azure Databricks", "Delta Lake", "ETL", "SQL Server", "Azure"],
    problem:
      "Complex processing jobs and queries ran on-premises over more than 100 million rows. Execution was slow, and the infrastructure behind it was expensive to keep running.",
    architecture: [
      "Migrated on-prem processing jobs and queries to Azure Databricks, integrated with the existing cloud infrastructure.",
      "Built scalable ETL workflows on Delta Lake for reliable cloud data processing.",
      "Refactored the data pipelines and tuned queries across different cluster configurations so results stay consistent in every environment.",
    ],
    impact: [
      "75% reduction in execution time across 100M+ rows.",
      "$3,000 per month cut from cloud infrastructure costs.",
      "Consistent performance across varied cloud clusters.",
    ],
  },
  {
    id: "legacy-modernization",
    title: "Legacy .NET Modernization",
    context: "Ascendion for Pearson",
    summary: "Legacy ASP.NET apps upgraded with an LLM-driven automation layer.",
    accent: "red",
    categories: ["ai-fullstack", "backend-cloud"],
    preview: "modernize",
    metrics: [
      { value: "70%", label: "less manual upgrade effort" },
      { value: "60%", label: "faster backend" },
    ],
    tags: ["ASP.NET Core", "LLM Automation", "Redis", "React.js", "Azure"],
    problem:
      "Business-critical .NET applications relied on legacy frameworks, conflicting NuGet packages and complex Telerik UI dependencies. They needed upgrading without disturbing the workflows built on them.",
    architecture: [
      "Engineered an LLM-driven automation layer for the upgrades, with prompt engineering, guardrails and decision workflows.",
      "Re-engineered Telerik UI dependencies into lightweight ASP.NET user controls, custom JS/CSS and reusable React.js components.",
      "Added Redis caching, async processing and background services to cut high-load API latency.",
    ],
    impact: [
      "70% less manual upgrade effort.",
      "60% better backend performance.",
      "Business-critical workflows preserved through the framework upgrades.",
    ],
  },
  {
    id: "plugin-architecture",
    title: "Plugin Architecture Suite",
    context: "Odessa Technologies",
    summary:
      "Modular .NET Core plugins that automate regional tax logic.",
    accent: "orange",
    categories: ["backend-cloud"],
    preview: "plugins",
    metrics: [
      { value: "TDD", label: "with regression coverage" },
      { value: "Modular", label: "client and region rules" },
    ],
    tags: [".NET Core", "C#", "Plugin Architecture", "TDD", "SQL Server"],
    problem:
      "Every client and region needs its own taxation logic. Adding those rules straight into the core asset finance product means manual work each time and puts platform stability at risk.",
    architecture: [
      "Built plugin modules in .NET Core that hook into the core product, so client and region rules stay isolated from it.",
      "Automated the taxation backend logic per client and region.",
      "Covered plugins with TDD, integration and regression tests, validating data accuracy through the Odessa test suite.",
    ],
    impact: [
      "Less manual implementation for each new client or region.",
      "Region-specific extensions ship without compromising core stability.",
      "Critical defects resolved and delivered on time against tight deadlines.",
    ],
  },
  {
    id: "remailer",
    title: "ReMailer - B2C AI Emailer",
    context: "Personal project",
    summary:
      "Renewal email campaigns started from a plain-English prompt.",
    accent: "purple",
    categories: ["ai-fullstack"],
    preview: "agent",
    metrics: [
      { value: "3", label: "dynamic user segments" },
      { value: "MCP", label: "natural-language triggers" },
    ],
    tags: ["Python", "Claude LLM", "MCP Servers", "Azure SQL DB", "SMTP"],
    problem:
      "Renewal reminders are repetitive: find who has expired, who is about to, and who has gone quiet, then send each group the right email. Done by hand, it takes time and people get missed.",
    architecture: [
      "Python and SMTP engine for both bulk and targeted high-priority delivery.",
      "Azure SQL query pipelines that segment users dynamically into expired, upcoming and inactive.",
      "An MCP server that exposes those tools to Claude, so a plain-English request triggers the whole workflow.",
    ],
    impact: [
      "Renewal outreach is automated end to end, from segmentation to delivery.",
      "Campaigns start from a sentence instead of a script.",
      "Open source and configurable through environment variables.",
    ],
    repo: "https://github.com/indrajitsahu/ReMailer-B2C-MCP-Server",
  },
];

export const githubSettings = {
  username: "indrajitsahu",
  /**
   * Overrides layered on top of the live GitHub data. Use exact repo names.
   * hidden: profile/meta repos, this site, and ones already featured above.
   */
  hidden: ["indrajitsahu", "indrajitsahu-portfolio", "ReMailer-B2C-MCP-Server"],
  /** Shown first, in this order. The rest sort by last update. */
  pinned: [] as string[],
  /** Repo name to description, replacing the one on GitHub. */
  descriptions: {} as Record<string, string>,
  /** Hosts whose demos no longer work (Heroku ended its free tier), so no dead links. */
  deadDemoHosts: ["herokuapp.com"],
  /** Repos shown before "Show all". */
  initialCount: 6,
};

/** Shown only if the live achievements page cannot be read. Tier is "", "x2", "x3" or "x4". */
export const githubAchievements = [
  { name: "Starstruck", tier: "" },
  { name: "Pull Shark", tier: "" },
  { name: "YOLO", tier: "" },
];

/** GitHub's page has no descriptions, so they are matched by badge name. */
export const achievementDescriptions: Record<string, string> = {
  Starstruck: "Created a repository that earned 16 stars or more.",
  "Pull Shark": "Opened pull requests that were merged.",
  YOLO: "Merged a pull request without a review.",
  Quickdraw: "Closed an issue or pull request within 5 minutes.",
  "Pair Extraordinaire": "Coauthored commits on a merged pull request.",
  "Galaxy Brain": "Answered discussions with accepted answers.",
  "Public Sponsor": "Sponsors open source work on GitHub.",
};

export const experience: Experience[] = [
  {
    company: "Ascendion",
    client: "Pearson",
    role: "Software Engineer",
    location: "Bangalore, India",
    period: "Nov 2025 - Present",
    accent: "orange",
    summary:
      "Leading modernization of legacy .NET applications, with LLM-driven automation doing the heavy lifting.",
    wins: [
      { value: "70%", label: "less manual upgrade effort" },
      { value: "60%", label: "faster backend" },
    ],
    highlights: [
      "Led modernization of legacy **.NET / ASP.NET Core** applications, upgrading frameworks and resolving NuGet and dependency conflicts while preserving business-critical workflows.",
      "Reduced manual upgrade effort by **70%** by engineering an LLM-driven automation layer with prompt engineering, guardrails and decision workflows.",
      "Re-engineered complex legacy **Telerik UI** dependencies into lightweight ASP.NET user controls, custom JS/CSS design system overlays and reusable React.js components.",
      "Improved backend performance by **60%** using Redis caching, async processing and background services to cut high-load API latency.",
      "Designed secure REST APIs with **JWT authentication** and centralized error handling; optimized complex SQL Server stored procedures, CTEs, views and indexing.",
      "Owned **Azure** services (App Services, Storage, Key Vault, monitoring) and multi-environment YAML CI/CD pipelines.",
    ],
    stack: [".NET Core", "Redis", "React.js", "SQL Server", "Azure", "LLM Automation"],
  },
  {
    company: "Odessa Technologies",
    role: "Software Engineer",
    location: "Bangalore, India",
    period: "Oct 2022 - Nov 2025",
    accent: "red",
    summary:
      "Built full-stack features, reporting and plugins for an enterprise asset finance platform.",
    wins: [
      { value: "60%", label: "lower calculation latency" },
      { value: "40%", label: "faster report data" },
    ],
    highlights: [
      "Designed and built scalable full-stack features for an enterprise asset finance platform using **.NET Core MVC, C#, Entity Framework Core**, SQL Server and React.js.",
      "Cut complex credit application calculation latency by **60%** with a Redis caching layer and JSON-based logic.",
      "Reduced reporting data retrieval time by **40%** with LINQ / EF Core eager loading and optimized financial SQL stored procedures and CTEs.",
      "Built **plugin backend modules** in .NET Core, enabling region-specific client extensions without compromising core stability.",
      "Built real-time REST APIs syncing SQL Server with React for an internal **Regression Test** monitoring tool; maintained code quality with SonarQube.",
    ],
    stack: [".NET Core MVC", "EF Core", "SQL Server", "React.js", "Redis", "SonarQube"],
  },
];

export const skillGroups: {
  title: string;
  accent: Accent;
  icon: "code" | "layout" | "cloud" | "brain";
  skills: string[];
}[] = [
  {
    title: "Core Languages",
    accent: "orange",
    icon: "code",
    skills: ["C#", "SQL", "JavaScript", "TypeScript", "Python"],
  },
  {
    title: "Frameworks & UI",
    accent: "red",
    icon: "layout",
    skills: [
      ".NET Core",
      "ASP.NET Core",
      "Entity Framework Core",
      "LINQ",
      "React.js",
      "Next.js",
      "JWT",
    ],
  },
  {
    title: "Cloud, Data & DevOps",
    accent: "green",
    icon: "cloud",
    skills: [
      "MS SQL Server",
      "Redis",
      "Azure App Services",
      "Azure Key Vault",
      "Azure Storage",
      "Azure DevOps",
      "Databricks",
      "Delta Lake",
      "AWS",
      "Docker",
      "ETL",
      "CI/CD",
      "Git",
      "JIRA",
    ],
  },
  {
    title: "Architecture & AI",
    accent: "purple",
    icon: "brain",
    skills: [
      "Microservices",
      "Distributed Systems",
      "OOP",
      "SOLID",
      "Design Patterns",
      "Agentic AI Systems",
      "MCP Servers",
      "Legacy Modernization",
    ],
  },
];

export const achievements: { value: string; label: string; detail: string }[] = [
  { value: "70%", label: "Upgrade work automated", detail: "LLM automation layer, Ascendion" },
  { value: "$3,000", label: "Saved every month", detail: "Databricks migration, Odessa" },
  { value: "60%", label: "Lower API latency", detail: "Redis and async processing" },
  { value: "40%", label: "Faster reporting", detail: "EF Core eager loading, Odessa" },
];

const linkedInCertifications =
  "https://www.linkedin.com/in/indrajitsahu/details/certifications/";

export const certifications: { title: string; provider: string; href: string }[] = [
  { title: "Azure Developer Training", provider: "Azure", href: linkedInCertifications },
  {
    title: "Azure Databricks Cloud Essential Training",
    provider: "LinkedIn Learning",
    href: linkedInCertifications,
  },
  {
    title: "AWS Essential Training for Developers",
    provider: "LinkedIn Learning",
    href: linkedInCertifications,
  },
  {
    title: "3x Google Cloud Challenge Badges",
    provider: "Google Cloud",
    href: "https://www.cloudskillsboost.google/public_profiles/aed146d0-d297-40c2-b457-fee57e79da53",
  },
  {
    title: "Docker Foundations Professional Certificate",
    provider: "LinkedIn Learning",
    href: linkedInCertifications,
  },
];

export const education = {
  degree: "B.Tech in Computer Science & Information Technology",
  school: "ITER, SOA University, Odisha",
  period: "Aug 2019 - Aug 2023",
  cgpa: "8/10",
  coursework: [
    "OOP",
    "Databases",
    "Discrete Math",
    "DSA",
    "Operating Systems",
    "Computer Networks",
    "Machine Learning",
  ],
};

export const contact = {
  intro:
    "Hiring for a .NET, cloud or AI role, or have a legacy system that needs a second life? Send me a note.",
  /**
   * Leave empty to open the visitor's email app (mailto).
   * Set to a Formspree URL, e.g. "https://formspree.io/f/xxxxxxx", to send directly.
   */
  formEndpoint: "",
};

export interface LegalDoc {
  title: string;
  paragraphs: string[];
}

/** Opened from the footer. Update Privacy if you set contact.formEndpoint or add analytics. */
export const legal: LegalDoc[] = [
  {
    title: "Privacy",
    paragraphs: [
      "This is a personal portfolio. It has no accounts, no ads and no analytics, and it sets no tracking cookies.",
      "The contact form does not store anything here. It opens your own email app with the message filled in, and nothing is sent until you press send there.",
      "Your browser keeps one small flag for the current session so the intro animation plays only once. It is cleared when you close the tab.",
      "The hosting provider may keep standard server logs, such as IP addresses, to run and protect the site. Links to LinkedIn, GitHub and other sites follow their own privacy policies.",
      `Questions? Email ${profile.email}.`,
    ],
  },
  {
    title: "Terms",
    paragraphs: [
      "This site presents my work and experience for information only. I keep it accurate and current, but it comes without warranties.",
      "The text and design are mine unless noted otherwise. Please ask before reusing them. Code in my public GitHub repositories is covered by the license in each repository.",
      "Company and product names belong to their owners. Mentioning them describes my work and does not imply endorsement.",
      "External links are provided for convenience. I am not responsible for their content.",
    ],
  },
];

export const footer = {
  /** Handwritten note above the giant name. A heart is drawn between the two parts. */
  doodle: { before: "crafted with", after: "& caffeine" },
};

export const navItems = [
  { id: "home", label: "Home" },
  { id: "projects", label: "Projects" },
  { id: "experience", label: "Experience" },
  { id: "skills", label: "Skills" },
  { id: "credentials", label: "Credentials" },
  { id: "contact", label: "Contact" },
] as const;

export type SectionId = (typeof navItems)[number]["id"];
