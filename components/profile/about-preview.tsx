import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedContent } from "@/components/motion/animated-content";
import type { PublicProfile } from "@/sanity/lib/content";

export function AboutPreview({ content }: { content?: PublicProfile }) {
  const summary = content?.homepageAboutSummary || "With an M.Sc. in Computer Science, I work across software engineering, applied AI, and full-stack development. At NIT Calicut, I researched sensor fusion, vehicle localization, and radar tracking. My institutional and industry experience includes database-driven applications at DSACS, Mahatma Gandhi University, and PHP web modules at Riss Technologies. Across these settings, I connect research-driven problem-solving with practical, maintainable software.";

  return <section className="about-preview" aria-labelledby="about-preview-heading">

    <AnimatedContent className="about-preview-image"><Image src={content?.aboutPortraitUrl || "/image/about-professional-portrait.webp"} alt={`Professional portrait of ${content?.name || "Rijul Raj V"}`} width={1086} height={1448} sizes="(max-width: 700px) 78vw, (max-width: 1100px) 30vw, 280px" quality={90} /></AnimatedContent>
    <AnimatedContent className="about-preview-copy" delay={70}>
      <SectionHeading id="about-preview-heading" eyebrow="01 / About me" title={content?.aboutTitle || "Curiosity meets engineering."} />
      <p>{summary}</p>
      <Link className="text-link" href="/about">More about me <span aria-hidden="true">→</span></Link>
    </AnimatedContent>
  </section>;
}
