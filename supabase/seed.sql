-- Starting content, taken from src/data/portfolio.ts. Run after schema.sql.
-- Existing rows are kept, so running it again never overwrites your edits.

insert into public.site_profile
  (id, name, role, focus, headline_top, headline_bottom, bio, location, email, phone, status_text, is_available, experience_start_date, profile_image_url, resume_url, contact_intro, doodle_text, footer_name)
values
  (
    1,
    'Indrajit Sahu',
    'Software Engineer',
    '.NET, Cloud & Agentic AI',
    'SOFTWARE',
    'ENGINEER',
    'I build .NET Core backends and bring legacy enterprise systems up to date. I also move heavy data pipelines to the cloud and put agentic AI to work on the repetitive parts.',
    'Bangalore, India',
    'indrajit93388@gmail.com',
    '+91 7064728030',
    'Open to opportunities',
    true,
    '2022-10-01',
    '/images/profile-placeholder.svg',
    '/resume.pdf',
    'Hiring for a .NET, cloud or AI role, or have a legacy system that needs a second life? Send me a note.',
    'crafted with ♥ & caffeine',
    'Indrajit Sahu'
  )
on conflict do nothing;

insert into public.hero_stats
  (label, value, accent_color, id, sort_order)
values
  (
    'Upgrade effort automated',
    '70%',
    'white',
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    'Data pipeline speedup',
    '75%',
    'white',
    '00000000-0000-4000-8000-000000000002',
    1
  )
on conflict do nothing;

insert into public.bento_cards
  (title, subtitle, link_url, design_preset, color_preset, icon_name, id, sort_order)
values
  (
    'Enterprise .NET & Legacy Modernization',
    'C# / ASP.NET Core / EF Core',
    '#experience',
    'solid',
    'orange',
    'Layers',
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    'High-Performance APIs, Redis & Databricks',
    'REST / Redis / Delta Lake',
    '#credentials',
    'solid',
    'green',
    'Gauge',
    '00000000-0000-4000-8000-000000000002',
    1
  ),
  (
    'Agentic AI, LLM Workflows & MCP',
    'Claude / MCP / Python',
    '#projects',
    'solid',
    'purple',
    'Bot',
    '00000000-0000-4000-8000-000000000003',
    2
  ),
  (
    'Full-Stack React, Azure & CI/CD',
    'React / Azure DevOps / YAML',
    '#skills',
    'solid',
    'red',
    'Blocks',
    '00000000-0000-4000-8000-000000000004',
    3
  )
on conflict do nothing;

insert into public.featured_projects
  (title, subtitle, description, problem, architecture, outcomes, impact_metric, impact_label, extra_metrics, tech_tags, categories, cover_image_url, mockup_preset, design_preset, color_preset, live_url, github_url, is_visible, id, sort_order)
values
  (
    'Azure Databricks Migration',
    'Odessa Technologies',
    'On-prem processing jobs moved to Azure Databricks and Delta Lake.',
    'Complex processing jobs and queries ran on-premises over more than 100 million rows. Execution was slow, and the infrastructure behind it was expensive to keep running.',
    'Migrated on-prem processing jobs and queries to Azure Databricks, integrated with the existing cloud infrastructure.
Built scalable ETL workflows on Delta Lake for reliable cloud data processing.
Refactored the data pipelines and tuned queries across different cluster configurations so results stay consistent in every environment.',
    array['75% reduction in execution time across 100M+ rows.', '$3,000 per month cut from cloud infrastructure costs.', 'Consistent performance across varied cloud clusters.']::text[],
    '75%',
    'less execution time',
    '[{"value":"$3,000","label":"saved per month","color":"green"},{"value":"100M+","label":"rows processed","color":"green"}]'::jsonb,
    array['Azure Databricks', 'Delta Lake', 'ETL', 'SQL Server', 'Azure']::text[],
    array['backend-cloud']::text[],
    '',
    'pipeline',
    'split',
    'green',
    '',
    '',
    true,
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    'Legacy .NET Modernization',
    'Ascendion for Pearson',
    'Legacy ASP.NET apps upgraded with an LLM-driven automation layer.',
    'Business-critical .NET applications relied on legacy frameworks, conflicting NuGet packages and complex Telerik UI dependencies. They needed upgrading without disturbing the workflows built on them.',
    'Engineered an LLM-driven automation layer for the upgrades, with prompt engineering, guardrails and decision workflows.
Re-engineered Telerik UI dependencies into lightweight ASP.NET user controls, custom JS/CSS and reusable React.js components.
Added Redis caching, async processing and background services to cut high-load API latency.',
    array['70% less manual upgrade effort.', '60% better backend performance.', 'Business-critical workflows preserved through the framework upgrades.']::text[],
    '70%',
    'less manual upgrade effort',
    '[{"value":"60%","label":"faster backend","color":"red"}]'::jsonb,
    array['ASP.NET Core', 'LLM Automation', 'Redis', 'React.js', 'Azure']::text[],
    array['ai-fullstack', 'backend-cloud']::text[],
    '',
    'modernize',
    'split',
    'red',
    '',
    '',
    true,
    '00000000-0000-4000-8000-000000000002',
    1
  ),
  (
    'Plugin Architecture Suite',
    'Odessa Technologies',
    'Modular .NET Core plugins that automate regional tax logic.',
    'Every client and region needs its own taxation logic. Adding those rules straight into the core asset finance product means manual work each time and puts platform stability at risk.',
    'Built plugin modules in .NET Core that hook into the core product, so client and region rules stay isolated from it.
Automated the taxation backend logic per client and region.
Covered plugins with TDD, integration and regression tests, validating data accuracy through the Odessa test suite.',
    array['Less manual implementation for each new client or region.', 'Region-specific extensions ship without compromising core stability.', 'Critical defects resolved and delivered on time against tight deadlines.']::text[],
    'TDD',
    'with regression coverage',
    '[{"value":"Modular","label":"client and region rules","color":"orange"}]'::jsonb,
    array['.NET Core', 'C#', 'Plugin Architecture', 'TDD', 'SQL Server']::text[],
    array['backend-cloud']::text[],
    '',
    'plugins',
    'split',
    'orange',
    '',
    '',
    true,
    '00000000-0000-4000-8000-000000000003',
    2
  ),
  (
    'ReMailer - B2C AI Emailer',
    'Personal project',
    'Renewal email campaigns started from a plain-English prompt.',
    'Renewal reminders are repetitive: find who has expired, who is about to, and who has gone quiet, then send each group the right email. Done by hand, it takes time and people get missed.',
    'Python and SMTP engine for both bulk and targeted high-priority delivery.
Azure SQL query pipelines that segment users dynamically into expired, upcoming and inactive.
An MCP server that exposes those tools to Claude, so a plain-English request triggers the whole workflow.',
    array['Renewal outreach is automated end to end, from segmentation to delivery.', 'Campaigns start from a sentence instead of a script.', 'Open source and configurable through environment variables.']::text[],
    '3',
    'dynamic user segments',
    '[{"value":"MCP","label":"natural-language triggers","color":"purple"}]'::jsonb,
    array['Python', 'Claude LLM', 'MCP Servers', 'Azure SQL DB', 'SMTP']::text[],
    array['ai-fullstack']::text[],
    '',
    'agent',
    'split',
    'purple',
    '',
    'https://github.com/indrajitsahu/ReMailer-B2C-MCP-Server',
    true,
    '00000000-0000-4000-8000-000000000004',
    3
  )
on conflict do nothing;

insert into public.github_repo_overrides
  (repo_name, custom_title, custom_description, is_hidden, is_pinned, sort_order)
values
  (
    'indrajitsahu',
    '',
    '',
    true,
    false,
    null
  ),
  (
    'indrajitsahu-portfolio',
    '',
    '',
    true,
    false,
    null
  ),
  (
    'ReMailer-B2C-MCP-Server',
    '',
    '',
    true,
    false,
    null
  )
on conflict do nothing;

insert into public.github_achievements
  (title, tier, description, icon_name, color_preset, badge_url, id, sort_order)
values
  (
    'Starstruck',
    '',
    'Created a repository that earned 16 stars or more.',
    'Star',
    'purple',
    '',
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    'Pull Shark',
    '',
    'Opened pull requests that were merged.',
    'GitPullRequest',
    'orange',
    '',
    '00000000-0000-4000-8000-000000000002',
    1
  ),
  (
    'YOLO',
    '',
    'Merged a pull request without a review.',
    'Zap',
    'green',
    '',
    '00000000-0000-4000-8000-000000000003',
    2
  )
on conflict do nothing;

insert into public.experiences
  (company, client_name, role, location, start_date, end_date, is_current, summary, color_preset, impact_metrics, tech_tags, bullets, id, sort_order)
values
  (
    'Ascendion',
    'Pearson',
    'Software Engineer',
    'Bangalore, India',
    '2025-11-01',
    null,
    true,
    'Leading modernization of legacy .NET applications, with LLM-driven automation doing the heavy lifting.',
    'orange',
    '[{"value":"70%","label":"less manual upgrade effort","color":"green"},{"value":"60%","label":"faster backend","color":"green"}]'::jsonb,
    array['.NET Core', 'Redis', 'React.js', 'SQL Server', 'Azure', 'LLM Automation']::text[],
    array['Led modernization of legacy **.NET / ASP.NET Core** applications, upgrading frameworks and resolving NuGet and dependency conflicts while preserving business-critical workflows.', 'Reduced manual upgrade effort by **70%** by engineering an LLM-driven automation layer with prompt engineering, guardrails and decision workflows.', 'Re-engineered complex legacy **Telerik UI** dependencies into lightweight ASP.NET user controls, custom JS/CSS design system overlays and reusable React.js components.', 'Improved backend performance by **60%** using Redis caching, async processing and background services to cut high-load API latency.', 'Designed secure REST APIs with **JWT authentication** and centralized error handling; optimized complex SQL Server stored procedures, CTEs, views and indexing.', 'Owned **Azure** services (App Services, Storage, Key Vault, monitoring) and multi-environment YAML CI/CD pipelines.']::text[],
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    'Odessa Technologies',
    '',
    'Software Engineer',
    'Bangalore, India',
    '2022-10-01',
    '2025-11-01',
    false,
    'Built full-stack features, reporting and plugins for an enterprise asset finance platform.',
    'red',
    '[{"value":"60%","label":"lower calculation latency","color":"green"},{"value":"40%","label":"faster report data","color":"green"}]'::jsonb,
    array['.NET Core MVC', 'EF Core', 'SQL Server', 'React.js', 'Redis', 'SonarQube']::text[],
    array['Designed and built scalable full-stack features for an enterprise asset finance platform using **.NET Core MVC, C#, Entity Framework Core**, SQL Server and React.js.', 'Cut complex credit application calculation latency by **60%** with a Redis caching layer and JSON-based logic.', 'Reduced reporting data retrieval time by **40%** with LINQ / EF Core eager loading and optimized financial SQL stored procedures and CTEs.', 'Built **plugin backend modules** in .NET Core, enabling region-specific client extensions without compromising core stability.', 'Built real-time REST APIs syncing SQL Server with React for an internal **Regression Test** monitoring tool; maintained code quality with SonarQube.']::text[],
    '00000000-0000-4000-8000-000000000002',
    1
  )
on conflict do nothing;

insert into public.skill_categories
  (name, icon_name, color_preset, skills, id, sort_order)
values
  (
    'Core Languages',
    'Code',
    'orange',
    array['C#', 'SQL', 'JavaScript', 'TypeScript', 'Python']::text[],
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    'Frameworks & UI',
    'PanelsTopLeft',
    'red',
    array['.NET Core', 'ASP.NET Core', 'Entity Framework Core', 'LINQ', 'React.js', 'Next.js', 'JWT']::text[],
    '00000000-0000-4000-8000-000000000002',
    1
  ),
  (
    'Cloud, Data & DevOps',
    'Cloud',
    'green',
    array['MS SQL Server', 'Redis', 'Azure App Services', 'Azure Key Vault', 'Azure Storage', 'Azure DevOps', 'Databricks', 'Delta Lake', 'AWS', 'Docker', 'ETL', 'CI/CD', 'Git', 'JIRA']::text[],
    '00000000-0000-4000-8000-000000000003',
    2
  ),
  (
    'Architecture & AI',
    'BrainCircuit',
    'purple',
    array['Microservices', 'Distributed Systems', 'OOP', 'SOLID', 'Design Patterns', 'Agentic AI Systems', 'MCP Servers', 'Legacy Modernization']::text[],
    '00000000-0000-4000-8000-000000000004',
    3
  )
on conflict do nothing;

insert into public.impact_cards
  (metric, label, subtext, color_preset, icon_name, id, sort_order)
values
  (
    '70%',
    'Upgrade work automated',
    'LLM automation layer, Ascendion',
    'green',
    '',
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    '$3,000',
    'Saved every month',
    'Databricks migration, Odessa',
    'green',
    '',
    '00000000-0000-4000-8000-000000000002',
    1
  ),
  (
    '60%',
    'Lower API latency',
    'Redis and async processing',
    'green',
    '',
    '00000000-0000-4000-8000-000000000003',
    2
  ),
  (
    '40%',
    'Faster reporting',
    'EF Core eager loading, Odessa',
    'green',
    '',
    '00000000-0000-4000-8000-000000000004',
    3
  )
on conflict do nothing;

insert into public.certifications
  (title, issuer, date_label, credential_url, icon_name, id, sort_order)
values
  (
    'Azure Developer Training',
    'Azure',
    '',
    'https://www.linkedin.com/in/indrajitsahu/details/certifications/',
    '',
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    'Azure Databricks Cloud Essential Training',
    'LinkedIn Learning',
    '',
    'https://www.linkedin.com/in/indrajitsahu/details/certifications/',
    '',
    '00000000-0000-4000-8000-000000000002',
    1
  ),
  (
    'AWS Essential Training for Developers',
    'LinkedIn Learning',
    '',
    'https://www.linkedin.com/in/indrajitsahu/details/certifications/',
    '',
    '00000000-0000-4000-8000-000000000003',
    2
  ),
  (
    '3x Google Cloud Challenge Badges',
    'Google Cloud',
    '',
    'https://www.cloudskillsboost.google/public_profiles/aed146d0-d297-40c2-b457-fee57e79da53',
    '',
    '00000000-0000-4000-8000-000000000004',
    3
  ),
  (
    'Docker Foundations Professional Certificate',
    'LinkedIn Learning',
    '',
    'https://www.linkedin.com/in/indrajitsahu/details/certifications/',
    '',
    '00000000-0000-4000-8000-000000000005',
    4
  )
on conflict do nothing;

insert into public.education
  (institution, degree, period, score, coursework, id, sort_order)
values
  (
    'ITER, SOA University, Odisha',
    'B.Tech in Computer Science & Information Technology',
    'Aug 2019 - Aug 2023',
    '8/10 CGPA',
    array['OOP', 'Databases', 'Discrete Math', 'DSA', 'Operating Systems', 'Computer Networks', 'Machine Learning']::text[],
    '00000000-0000-4000-8000-000000000001',
    0
  )
on conflict do nothing;

insert into public.social_links
  (platform, label, url, icon_name, is_visible, id, sort_order)
values
  (
    'linkedin',
    'LinkedIn',
    'https://www.linkedin.com/in/indrajitsahu/',
    'Linkedin',
    true,
    '00000000-0000-4000-8000-000000000001',
    0
  ),
  (
    'github',
    'GitHub',
    'https://github.com/indrajitsahu',
    'Github',
    true,
    '00000000-0000-4000-8000-000000000002',
    1
  ),
  (
    'x',
    'X (Twitter)',
    'https://x.com/indrajitsahu30',
    'Twitter',
    true,
    '00000000-0000-4000-8000-000000000003',
    2
  ),
  (
    'instagram',
    'Instagram',
    'https://www.instagram.com/hey.indrrr_/',
    'Instagram',
    true,
    '00000000-0000-4000-8000-000000000004',
    3
  ),
  (
    'email',
    'Email',
    'mailto:indrajit93388@gmail.com',
    'Mail',
    true,
    '00000000-0000-4000-8000-000000000005',
    4
  )
on conflict do nothing;
