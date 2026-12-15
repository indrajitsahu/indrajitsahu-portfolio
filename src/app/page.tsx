import { FloatingBackToTop } from "@/components/FloatingBackToTop";
import { Footer } from "@/components/layout/Footer";
import { IdentityCard } from "@/components/layout/IdentityCard";
import { NavDock } from "@/components/layout/NavDock";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { site } from "@/data/portfolio";
import { getYearsOfExperience } from "@/lib/experience";
import { getGitHubData } from "@/lib/github";
import { getContent, resumeLink, withIcons } from "@/lib/portfolio-loader";

/** Refreshes hourly. Admin saves refresh it at once. */
export const revalidate = 3600;

export default async function Home() {
  const content = await getContent();
  const profile = content.site_profile;
  const github = await getGitHubData(
    content.github_repo_overrides,
    withIcons(content.github_achievements),
  );
  const years = getYearsOfExperience(profile.experience_start_date);
  const socials = withIcons(content.social_links.filter((link) => link.is_visible));
  const resume = resumeLink(profile);
  const personJsonLd = {
    "@context": "https://schema.org",
    "@type": "Person",
    name: profile.name,
    jobTitle: profile.role,
    url: site.url,
    address: { "@type": "PostalAddress", addressLocality: profile.location },
    sameAs: socials.map((link) => link.url).filter((url) => url.startsWith("http")),
  };

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd).replace(/</g, "\\u003c") }}
      />
      <a
        href="#projects"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink focus:translate-y-0"
      >
        Skip to projects
      </a>
      <NavDock />
      <FloatingBackToTop />
      <div className="mx-auto grid max-w-[1280px] gap-9 px-5 pt-20 pb-28 sm:px-8 sm:pt-24 lg:gap-14 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[344px_minmax(0,1fr)] xl:gap-20">
        <div>
          <div className="lg:sticky lg:top-24">
            <IdentityCard profile={profile} socials={socials} resume={resume} />
          </div>
        </div>
        <main className="@container min-w-0 space-y-28 sm:space-y-36">
          <Hero
            years={years}
            profile={profile}
            stats={content.hero_stats}
            cards={withIcons(content.bento_cards)}
          />
          <Projects
            featured={content.featured_projects.filter((project) => project.is_visible)}
            {...github}
          />
          <Experience years={years} jobs={content.experiences} />
          <Skills groups={withIcons(content.skill_categories)} />
          <Credentials
            impact={withIcons(content.impact_cards)}
            certifications={withIcons(content.certifications)}
            education={content.education}
          />
          <Contact profile={profile} socials={socials} resume={resume} />
        </main>
      </div>
      <Footer year={new Date().getFullYear()} profile={profile} />
    </>
  );
}
