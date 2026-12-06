import Image from "next/image";
import Link from "next/link";
import { Fragment } from "react";
import type { PublicProfile } from "@/sanity/lib/content";
import { HeroBackground } from "./hero-background";
import { HeroMotion } from "./hero-motion";

const technologies = [
  { name: "React", src: "/image/logos/react.svg" },
  { name: "Next.js", src: "/image/logos/nextdotjs.svg" },
  { name: "TypeScript", src: "/image/logos/typescript.svg" },
  { name: "Python", src: "/image/logos/python.svg" },
  { name: "PyTorch", src: "/image/logos/pytorch.svg" },
];

const fallback = {
  name: "Rijul Raj V",
  designation: "Software Engineer · AI/ML Developer · Researcher",
  headline: "Building intelligent systems and reliable software.",
  description: "M.Sc. Computer Science graduate with experience in applied machine learning, full-stack development and research-driven software engineering.",
  portraitUrl: "/image/hero-portrait.webp",
  primaryActionLabel: "View Projects",
  primaryActionUrl: "#selected-work",
  secondaryActionLabel: "About Me",
  secondaryActionUrl: "/about",
};

export function Hero({ content }: { content: PublicProfile }) {
  const name = content.name.trim() || fallback.name;
  const nameWithoutV = name.replace(/\s+V$/i, "");
  const hasFinalV = name !== nameWithoutV;
  const designationItems = (content.title || fallback.designation).split(/\s*(?:·|•|\||&)\s*/).filter(Boolean);
  const headline = content.heroHeadline || fallback.headline;
  const description = content.heroDescription || fallback.description;
  const portraitUrl = content.heroPortraitUrl || fallback.portraitUrl;
  const primaryUrl = content.primaryActionUrl || fallback.primaryActionUrl;
  const primaryLabel = content.primaryActionLabel || fallback.primaryActionLabel;
  const secondaryUrl = content.secondaryActionUrl || fallback.secondaryActionUrl;
  const secondaryLabel = content.secondaryActionLabel || fallback.secondaryActionLabel;

  return (
    <section className="professional-hero" aria-labelledby="home-heading">
      <HeroBackground />
      <div className="professional-hero-layout">
        <div className="professional-hero-content">
          <div className="professional-hero-identity">
            <p className="professional-hero-designation">
              {designationItems.map((item, index) => <span key={item}>{index > 0 && <i aria-hidden="true">·</i>}{item}</span>)}
            </p>
            <h1 id="home-heading" className="professional-hero-name" aria-label={name}>
              {hasFinalV ? <>{nameWithoutV.split(/\s+/).map((part, index) => <Fragment key={`${part}-${index}`}>{index > 0 ? "\u200B" : null}<span className="hero-name-word">{part}</span></Fragment>)}{"\u200B"}<span className="hero-name-word hero-name-highlight">V</span></> : name}
            </h1>
            <span className="professional-hero-accent" aria-hidden="true" />
          </div>
          <div className="professional-hero-details">
            <h2 className="professional-hero-headline">{headline.split(/(intelligent systems)/i).map((part, index) => /intelligent systems/i.test(part) ? <span className="professional-hero-headline-highlight" key={`${part}-${index}`}>{part}</span> : part)}</h2>
            <p className="professional-hero-description">{description}</p>
            <div className="professional-hero-actions">
              <Link className="professional-hero-primary" href={primaryUrl}>
                <span className="professional-hero-primary-inner"><span aria-hidden="true" className="professional-hero-code">&lt;/&gt;</span>{primaryLabel}<span aria-hidden="true" className="professional-hero-arrow">→</span></span>
              </Link>
              <Link className="professional-hero-secondary" href={secondaryUrl}>
                <svg className="professional-hero-person" aria-hidden="true" viewBox="0 0 24 24" fill="none"><circle cx="12" cy="7" r="3.5" stroke="currentColor" strokeWidth="1.8" /><path d="M4.5 20v-1.4a6.2 6.2 0 0 1 6.2-6.2h2.6a6.2 6.2 0 0 1 6.2 6.2V20H4.5Z" stroke="currentColor" strokeWidth="1.8" strokeLinejoin="round" /></svg>{secondaryLabel}
              </Link>
            </div>
            <ul className="professional-hero-tech" aria-label="Technology stack">
              <li className="professional-hero-tech-label">Tech stack</li>
              {technologies.map((technology) => (
                <li key={technology.name} title={technology.name} aria-label={technology.name}>
                  <Image src={technology.src} alt="" width={28} height={28} />
                </li>
              ))}
            </ul>
          </div>
        </div>
        <div className="professional-hero-portrait" aria-hidden="false">
          <Image
            src={portraitUrl}
            alt={`Portrait of ${name} in a navy shirt.`}
            fill
            preload
            sizes="(max-width: 900px) 90vw, 56vw"
            quality={90}
            className="professional-hero-portrait-image"
          />
        </div>
      </div>
      <HeroMotion />
    </section>
  );
}
