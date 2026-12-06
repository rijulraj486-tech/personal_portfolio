import type { Metadata } from "next";
import type { ReactNode } from "react";
import { Geist } from "next/font/google";
import { SiteFooter } from "@/components/layout/site-footer";
import { SiteHeader } from "@/components/layout/site-header";
import { Providers } from "@/components/providers";
import { ScrollToTop } from "@/components/ui/scroll-to-top";
import { getPublicProfile, getWebsiteSettings } from "@/sanity/lib/content";
import "../globals.css";
import "../refinements.css";

const geist = Geist({ variable: "--font-geist", subsets: ["latin"] });
export async function generateMetadata(): Promise<Metadata> {
  const [settings, person] = await Promise.all([getWebsiteSettings(), getPublicProfile()]);
  const canonicalOrigin = settings.canonicalOrigin || "https://personal-portfolio-three-lime-59.vercel.app";
  return { metadataBase: new URL(canonicalOrigin), title: { default: settings.title, template: `%s | ${person.name}` }, description: settings.description, alternates: { canonical: "/" }, openGraph: { title: settings.title, description: settings.description, url: canonicalOrigin, siteName: person.name, type: "website", images: settings.socialImageUrl ? [settings.socialImageUrl] : undefined }, twitter: { card: "summary_large_image", title: settings.title, description: settings.description, images: settings.socialImageUrl ? [settings.socialImageUrl] : undefined } };
}
const themeScript = `(() => { let preference = "system"; try { const stored = localStorage.getItem("portfolio-theme"); if (stored === "light" || stored === "dark" || stored === "system") preference = stored; } catch {} try { const theme = preference === "system" && matchMedia("(prefers-color-scheme: dark)").matches ? "dark" : preference === "system" ? "light" : preference; const root = document.documentElement; root.classList.remove("light", "dark"); root.classList.add(theme); root.style.colorScheme = theme; } catch {} })();`;
const motionScript = `(() => { let preference = "running"; try { if (localStorage.getItem("portfolio-motion") === "paused") preference = "paused"; } catch {} document.documentElement.dataset.motion = preference; })();`;

export default function PortfolioLayout({ children }: { children: ReactNode }) {
  return <PortfolioContent>{children}</PortfolioContent>;
}

async function PortfolioContent({ children }: { children: ReactNode }) {
  const [person, settings] = await Promise.all([getPublicProfile(), getWebsiteSettings()]);
  const siteUrl = settings.canonicalOrigin || "https://personal-portfolio-three-lime-59.vercel.app";
  return <div className={geist.variable}><script dangerouslySetInnerHTML={{ __html: themeScript }} /><script dangerouslySetInnerHTML={{ __html: motionScript }} /><script type="application/ld+json" dangerouslySetInnerHTML={{ __html: JSON.stringify({ "@context": "https://schema.org", "@type": "Person", name: person.name, url: siteUrl, jobTitle: person.title, email: person.email, sameAs: [person.githubUrl, person.linkedInUrl] }) }} /><Providers><div className="site-shell"><SiteHeader resumeAvailable={Boolean(person.resumeUrl)} /><main className="site-main">{children}</main><ScrollToTop /><SiteFooter text={person.footerText} /></div></Providers></div>;
}
