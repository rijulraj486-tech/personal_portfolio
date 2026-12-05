import Image from "next/image";
import Link from "next/link";
import { profile } from "@/lib/profile";
import { HeroMotion } from "./hero-motion";
import { SectionBackground } from "@/components/motion/section-background";
import type { PublicProfile } from "@/sanity/lib/content";

export function Hero({ content = { ...profile, introduction: "Building intelligent systems. Engineering reliable software.", aboutIntroduction: "", aboutBiography: "", aboutTitle: "Curiosity meets engineering.", additionalContent: "", domains: ["Software Engineering", "Applied AI & Machine Learning", "Full-Stack Development"], portraitUrl: "/image/portfolio-hero-cee1c1899c8b.webp", secondaryPortraitUrl: "/image/profile-portrait.jpg", primaryActionLabel: "Explore My Work", primaryActionUrl: "#selected-work", researchHighlight: "CMSF-Net · SDF 2026 · 31.5% lower RMSE vs KalmanNet", availability: "", contactHeading: "Let's build something meaningful.", contactDescription: "", footerText: "" } }: { content?: PublicProfile }) {
  const name = content.name.trim().split(/\s+/);
  const firstName = name.shift() ?? "Rijul";
  const familyName = name.join(" ") || "Raj V";
  const introduction = content.introduction.split(/\s+(?=Engineering|Building|Applied|Research|Creating)/, 2);
  return (
    <section className="editorial-hero reference-hero" aria-labelledby="home-heading">
      <div className="hero-stage">
        <div className="reference-portrait-frame">
          <Image
            className="reference-hero-image"
            src={content.portraitUrl}
            alt={content.name}
            fill
            preload
            sizes="100vw"
            quality={95}
          />
          <div className="reference-portrait-caption">
            <small>01 / Focus</small>
            <strong>Software<br />Engineering</strong>
            <span>Applied AI/ML <i aria-hidden="true" /> Full-stack</span>
          </div>
        </div>
        <SectionBackground intensity={0.92} className="section-background--hero-overlay" />
        <div className="reference-hero-wash" aria-hidden="true" />
        <div className="reference-hero-lighting" aria-hidden="true" />
        <div className="hero-grid" aria-hidden="true" />
        <HeroMotion />
        <span className="reference-hero-wordmark" aria-hidden="true">RIJUL</span>
        <div className="reference-hero-copy">
          <p className="reference-hero-designation">{content.title}</p>
          <p className="reference-hero-statement"><span className="reference-hero-statement-line">{introduction[0] || "Building intelligent systems."}</span>{" "}<span className="reference-hero-statement-line">{introduction[1] || "Engineering reliable software."}</span></p>
          <Link className="reference-hero-action" href={content.primaryActionUrl || "#selected-work"}><span className="reference-hero-action-inner">{content.primaryActionLabel || "Explore My Work"} <span className="reference-hero-action-arrow" aria-hidden="true">↘</span></span></Link>
        </div>
        <Link className="reference-work-card" href="/projects/cmsf-net">
          <span className="reference-work-card-inner">
          <span className="reference-work-visual">
            <i aria-hidden="true" /><i aria-hidden="true" /><i aria-hidden="true" />
            <span className="reference-work-label">{content.researchHighlight ? "Featured Research" : "Selected Work"}</span>
            <strong className="reference-work-metric">31.5<span>%</span></strong>
            <em className="reference-work-result">Lower RMSE vs KalmanNet</em>
          </span>
          <span className="reference-work-footer"><b>CMSF-Net · SDF 2026</b><em>Causal Mamba Sensor Fusion · Bonn</em></span>
          </span>
          <span className="sr-only">First-author research accepted and presented at SDF 2026 in Bonn, Germany. The result is from the held-out NCLT evaluation.</span>
        </Link>
        <div className="reference-hero-name">
          <p>©2026</p>
          <h1 id="home-heading">{firstName}</h1>
          <span>{familyName}</span>
        </div>
        <aside className="reference-contact-card" aria-label="Contact Rijul Raj V">
          <a className="reference-contact-main" href={`mailto:${content.email}`} aria-label={`Email ${content.name} at ${content.email}`}>
            <Image className="reference-contact-image" src={content.secondaryPortraitUrl} alt="" width={413} height={413} sizes="64px" />
            <span className="reference-contact-copy"><small>Email {firstName}</small><strong>{content.name}</strong><em>{content.title}</em></span>
            <b aria-hidden="true">↗</b>
          </a>
          <nav className="reference-contact-links" aria-label="Professional links">
            <a href={content.linkedInUrl} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a>
            <a href={content.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a>
          </nav>
        </aside>
        <div className="reference-hero-footnote">{content.domains.map((domain, index) => <span key={domain}>{index ? " · " : ""}{domain}</span>)}</div>
        <Link className="hero-scroll" href="#selected-work">Scroll to explore <span aria-hidden="true">↓</span></Link>
      </div>
    </section>
  );
}
