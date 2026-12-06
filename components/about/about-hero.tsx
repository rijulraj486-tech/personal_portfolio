"use client";

import Image from "next/image";
import { useEffect, useRef, useState } from "react";
import type { AboutBannerContent } from "@/sanity/lib/content";
import { useMotionEnabled, usePrefersReducedMotion } from "@/components/motion/motion-preferences";
import { AboutHeroBackground } from "./about-hero-background";

const defaults = {
  label: "ABOUT",
  headline: "Building with purpose,",
  highlight: "learning with curiosity.",
  description: "A passionate developer and problem-solver who loves turning ideas into meaningful digital experiences, while constantly exploring, learning, and growing.",
  portraitAlt: "Rijul Raj V wearing a maroon shirt and sunglasses",
  ctaLabel: "MORE ABOUT ME",
  ctaDestination: "#about-details",
};

function safeAnchor(destination: string | undefined) {
  return destination && /^#[A-Za-z][\w:-]*$/.test(destination) ? destination : defaults.ctaDestination;
}

export function AboutHero({ content }: Readonly<{ content?: AboutBannerContent }>) {
  const sectionRef = useRef<HTMLElement>(null);
  const [inView, setInView] = useState(false);
  const [tabVisible, setTabVisible] = useState(true);
  const [hasEntered, setHasEntered] = useState(false);
  const motionEnabled = useMotionEnabled();
  const reducedMotion = usePrefersReducedMotion();

  useEffect(() => {
    const section = sectionRef.current;
    if (!section) return;

    const updateVisibility = () => setTabVisible(document.visibilityState === "visible");
    updateVisibility();
    document.addEventListener("visibilitychange", updateVisibility);

    if (typeof IntersectionObserver === "undefined") {
      return () => document.removeEventListener("visibilitychange", updateVisibility);
    }

    const observer = new IntersectionObserver(([entry]) => setInView(Boolean(entry?.isIntersecting)), { threshold: 0.01 });
    observer.observe(section);
    return () => {
      observer.disconnect();
      document.removeEventListener("visibilitychange", updateVisibility);
    };
  }, []);

  const animated = inView && tabVisible && motionEnabled && !reducedMotion;
  const entranceActive = animated && !hasEntered;

  useEffect(() => {
    if (!entranceActive) return;
    const timer = window.setTimeout(() => setHasEntered(true), 1200);
    return () => window.clearTimeout(timer);
  }, [entranceActive]);

  if (content?.visible === false) return null;

  const portraitUrl = content?.portraitUrl || "/image/about-hero-portrait.webp";

  return (
    <section ref={sectionRef} className="about-hero" aria-labelledby="about-hero-title" data-animate={animated ? "true" : undefined} data-entrance={entranceActive ? "true" : undefined}>
      <AboutHeroBackground animated={animated} />
      <div className="about-hero__layout">
        <div className="about-hero__portrait-slot">
          <Image className="about-hero__portrait-image" src={portraitUrl} alt={content?.portraitAlt || defaults.portraitAlt} width={1086} height={1448} preload quality={90} sizes="(max-width: 760px) 42vw, (max-width: 1100px) 48vw, 43vw" />
        </div>
        <div className="about-hero__content">
          <div className="about-hero__intro">
            <p className="about-hero__label"><span className="about-hero__accent-line" /><span>{content?.label || defaults.label}</span></p>
            <h1 id="about-hero-title" className="about-hero__headline"><span>{content?.headline || defaults.headline}</span><span className="about-hero__highlight">{content?.highlight || defaults.highlight}</span></h1>
          </div>
          <p className="about-hero__description">{content?.description || defaults.description}</p>
          <a className="about-hero__cta" href={safeAnchor(content?.ctaDestination)}>
            <span>{content?.ctaLabel || defaults.ctaLabel}</span>
            <svg viewBox="0 0 24 24" aria-hidden="true"><path d="M4 12h15m-6-6 6 6-6 6" fill="none" stroke="currentColor" strokeWidth="1.8" strokeLinecap="round" strokeLinejoin="round" /></svg>
          </a>
        </div>
      </div>
    </section>
  );
}
