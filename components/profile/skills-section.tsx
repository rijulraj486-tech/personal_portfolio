import { skillGroups as defaultSkillGroups } from "@/lib/skills";
import type { SkillGroup } from "@/lib/skills";
import { SectionHeading } from "@/components/ui/section-heading";
import Link from "next/link";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { TechnologyLogoStrip } from "@/components/profile/technology-logo-strip";
import { motionTokens } from "@/components/motion/tokens";
const skillIconPaths: Record<string, string> = {
  "Programming Languages": "m8 7-4 5 4 5m8-10 4 5-4 5m-3-11-2 12",
  "Artificial Intelligence & Machine Learning": "M12 3v3m0 12v3M3 12h3m12 0h3m-2.6-6.4-2.1 2.1m-6.6 6.6-2.1 2.1m0-10.8 2.1 2.1m6.6 6.6 2.1 2.1M12 8l1.2 2.8L16 12l-2.8 1.2L12 16l-1.2-2.8L8 12l2.8-1.2L12 8Z",
  "Computer Vision, NLP & Research": "M10.5 18a7.5 7.5 0 1 1 5.3-2.2L21 21m-10.5-8.5h5m-2.5-2.5v5",
  "Frontend Development": "M3 5h18v14H3zM3 9h18M7 7h.01M10 7h.01",
  "Backend & Databases": "M5 6.5C5 5.1 8.1 4 12 4s7 1.1 7 2.5S15.9 9 12 9 5 7.9 5 6.5Zm0 0v11C5 18.9 8.1 20 12 20s7-1.1 7-2.5v-11M5 12c0 1.4 3.1 2.5 7 2.5s7-1.1 7-2.5",
  "Generative & Agentic AI": "M12 3v4m0 10v4M3 12h4m10 0h4m-2.6-6.4-2.8 2.8m-3.2 3.2-2.8 2.8m0-8.8 2.8 2.8m3.2 3.2 2.8 2.8",
  "Development Tools": "m7 8-4 4 4 4m10-8 4 4-4 4m-3-11-4 14",
  "Software Engineering & Design": "m12 3 8 4.5v9L12 21l-8-4.5v-9L12 3Zm0 9 8-4.5M12 12v9m0-9L4 7.5",
};

export function SkillsSection({ groups = defaultSkillGroups }: { groups?: readonly SkillGroup[] }) {
  const featuredLogos = groups.flatMap((group) => (group as SkillGroup & { featuredLogos?: { name: string; src: string }[] }).featuredLogos ?? []);
  return <section className="profile-section expertise-section" id="technical-expertise" aria-labelledby="skills-heading"><SectionHeading id="skills-heading" eyebrow="Capabilities" title="Technical expertise" description="A considered toolkit for building intelligent products, research systems, and dependable software." /><TechnologyLogoStrip featuredLogos={featuredLogos} /><div className="skills-grid">{groups.map((group, index) => <SpotlightCard as="section" reveal revealDelay={index * (motionTokens.staggerMs * 0.75)} spotlightColor={motionTokens.spotlightColor} intensity={motionTokens.skillSpotlightIntensity} spotlightSize={200} borderGlow={0.25} flare={false} grain={0} theme="light" className="skill-group" key={group.title}><h3><span aria-hidden="true"><svg viewBox="0 0 24 24" fill="none"><path d={skillIconPaths[group.title] ?? skillIconPaths["Development Tools"]} stroke="currentColor" strokeWidth="1.55" strokeLinecap="round" strokeLinejoin="round" /></svg></span>{group.title}</h3><p>{group.description}</p><ul className="tag-list">{group.skills.map((skill) => <li key={skill}>{skill}</li>)}</ul>{group.title === "Generative & Agentic AI" ? <p className="skill-note">Credential-backed knowledge; production experience is still developing.</p> : null}{group.projects?.length ? <div className="skill-project-links" aria-label={`Related ${group.title} case studies`}>{group.projects.map((slug) => <Link key={slug} href={`/projects/${slug}`}>{slug === "cmsf-net" ? "CMSF-Net" : slug.replace(/-/g, " ")} ↗</Link>)}</div> : null}</SpotlightCard>)}</div></section>;
}
