import { Footer } from "@/components/layout/Footer";
import { IdentityCard } from "@/components/layout/IdentityCard";
import { NavDock } from "@/components/layout/NavDock";
import { Contact } from "@/components/sections/Contact";
import { Credentials } from "@/components/sections/Credentials";
import { Experience } from "@/components/sections/Experience";
import { Hero } from "@/components/sections/Hero";
import { Projects } from "@/components/sections/Projects";
import { Skills } from "@/components/sections/Skills";
import { profile, site, socials } from "@/data/portfolio";
import { getYearsOfExperience } from "@/lib/experience";
import { getGitHubData } from "@/lib/github";

const personJsonLd = {
  "@context": "https://schema.org",
  "@type": "Person",
  name: profile.name,
  jobTitle: profile.role,
  url: site.url,
  address: { "@type": "PostalAddress", addressLocality: "Bangalore", addressCountry: "IN" },
  sameAs: socials.filter((s) => s.kind !== "email").map((s) => s.href),
};

export default async function Home() {
  const github = await getGitHubData();
  const years = getYearsOfExperience();

  return (
    <>
      <script
        type="application/ld+json"
        dangerouslySetInnerHTML={{ __html: JSON.stringify(personJsonLd) }}
      />
      <a
        href="#projects"
        className="fixed top-4 left-4 z-50 -translate-y-24 rounded-full bg-white px-4 py-2 text-sm font-semibold text-ink focus:translate-y-0"
      >
        Skip to projects
      </a>
      <NavDock />
      <div className="mx-auto grid max-w-[1280px] gap-14 px-5 pt-24 pb-28 sm:px-8 lg:grid-cols-[320px_minmax(0,1fr)] xl:grid-cols-[344px_minmax(0,1fr)] xl:gap-20">
        <div>
          <div className="lg:sticky lg:top-24">
            <IdentityCard />
          </div>
        </div>
        <main className="@container min-w-0 space-y-28 sm:space-y-36">
          <Hero years={years} />
          <Projects {...github} />
          <Experience years={years} />
          <Skills />
          <Credentials />
          <Contact />
        </main>
      </div>
      <Footer year={new Date().getFullYear()} />
    </>
  );
}
