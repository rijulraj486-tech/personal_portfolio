import Image from "next/image";
import Link from "next/link";
import { SectionHeading } from "@/components/ui/section-heading";
import { AnimatedContent } from "@/components/motion/animated-content";
import type { PublicProfile } from "@/sanity/lib/content";

export function AboutPreview({ content }: { content?: PublicProfile }) {
  return <section className="about-preview" aria-labelledby="about-preview-heading">

    <AnimatedContent className="about-preview-image"><Image src={content?.secondaryPortraitUrl ?? "/image/profile-portrait.jpg"} alt={`Professional portrait of ${content?.name ?? "Rijul Raj V"}`} width={413} height={413} sizes="(max-width: 700px) 45vw, 260px" /></AnimatedContent>
    <AnimatedContent className="about-preview-copy" delay={70}>
      <SectionHeading id="about-preview-heading" eyebrow="01 / About me" title={content?.aboutTitle || "Curiosity meets engineering."} />
      <p>{content?.aboutBiography ?? "I'm an M.Sc. Computer Science graduate with experience in applied AI research at NIT Calicut and practical software development."}</p>
      <p>{content?.aboutIntroduction ?? "I build intelligent systems and reliable applications by combining research with engineering."}</p>
      <ul className="about-focus-list">{(content?.domains ?? ["Software Engineering", "Applied AI & Machine Learning", "Full-Stack Development"]).map((domain) => <li key={domain}>{domain}</li>)}</ul>
      <Link className="text-link" href="/about">More about me <span aria-hidden="true">→</span></Link>
    </AnimatedContent>
  </section>;
}
