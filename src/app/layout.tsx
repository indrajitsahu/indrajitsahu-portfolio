import type { Metadata, Viewport } from "next";
import { Caveat, Inter, JetBrains_Mono, Montserrat, Plus_Jakarta_Sans } from "next/font/google";
import { CustomCursor } from "@/components/CustomCursor";
import { InteractiveDotGrid } from "@/components/InteractiveDotGrid";
import { PageTransition } from "@/components/PageTransition";
import { Preloader } from "@/components/Preloader";
import { PreloaderProvider } from "@/components/PreloaderProvider";
import { TapBadge } from "@/components/TapBadge";
import { MotionProvider } from "@/components/layout/MotionProvider";
import { site } from "@/data/portfolio";
import { getYearsOfExperience } from "@/lib/experience";
import { getContent } from "@/lib/portfolio-loader";
import "./globals.css";

const inter = Inter({ subsets: ["latin"], variable: "--font-inter" });
const jakarta = Plus_Jakarta_Sans({ subsets: ["latin"], variable: "--font-jakarta" });
const jetbrains = JetBrains_Mono({ subsets: ["latin"], variable: "--font-jetbrains" });
// Footer only, so these two are not preloaded.
const montserrat = Montserrat({ subsets: ["latin"], variable: "--font-montserrat", preload: false });
const caveat = Caveat({ subsets: ["latin"], variable: "--font-caveat", preload: false });

// A function, so the years of experience refresh with the page.
export async function generateMetadata(): Promise<Metadata> {
  const profile = (await getContent()).site_profile;
  const years = getYearsOfExperience(profile.experience_start_date);
  const title = `${profile.name} | ${[profile.role, profile.focus].filter(Boolean).join(" - ")}`;
  const description = `${profile.role} in ${profile.location} with ${years.toFixed(1)}+ years of experience. ${profile.bio}`;
  return {
    metadataBase: new URL(site.url),
    title,
    description,
    authors: [{ name: profile.name }],
    alternates: { canonical: "/" },
    openGraph: {
      type: "website",
      url: "/",
      title,
      description,
      siteName: profile.name,
      locale: "en_US",
    },
    twitter: { card: "summary_large_image", title, description },
  };
}

export const viewport: Viewport = { themeColor: "#050505" };

export default async function RootLayout({ children }: { children: React.ReactNode }) {
  const { name } = (await getContent()).site_profile;
  return (
    <html
      lang="en"
      data-scroll-behavior="smooth"
      className={`${inter.variable} ${jakarta.variable} ${jetbrains.variable} ${montserrat.variable} ${caveat.variable}`}
      // The preloader script sets data-intro on this element before hydration.
      suppressHydrationWarning
    >
      <body className="font-sans">
        <noscript>
          <style>{"[data-reveal]{opacity:1!important;transform:none!important}"}</style>
        </noscript>
        <Preloader name={name} />
        <MotionProvider>
          <PreloaderProvider>
            <PageTransition>
              <InteractiveDotGrid />
              <div className="relative z-10">{children}</div>
            </PageTransition>
          </PreloaderProvider>
          <CustomCursor />
          <TapBadge />
        </MotionProvider>
      </body>
    </html>
  );
}
