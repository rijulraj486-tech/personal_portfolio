import type { Experience } from "@/types/experience";
import { SectionHeading } from "@/components/ui/section-heading";
import Link from "next/link";
import { AnimatedContent } from "@/components/motion/animated-content";
type ExperienceTimelineProps = Readonly<{ items: readonly Experience[]; heading?: boolean }>;
export function ExperienceTimeline({ items, heading = true }: ExperienceTimelineProps) {
  return <section className="profile-section experience-section" aria-labelledby="experience-heading">

    {heading ? <SectionHeading id="experience-heading" eyebrow="04 / Experience" title="Professional journey" description="Research, institutional software, and web development across academic and industry settings." /> : null}
    <ol className="experience-timeline">
      {items.map((item, index) => <AnimatedContent as="li" className="experience-item" delay={index * 60} key={`${item.organization}-${item.role}`}>
        <span className="experience-index" aria-hidden="true">0{index + 1}</span>
        <div className="timeline-marker" aria-hidden="true" />
        <article>
          <div className="experience-meta"><p className="experience-period">{item.period}</p><p className="muted-text">{item.location}</p></div>
          <h3>{item.role}</h3>
          <p className="experience-organization">{item.organization}</p>
          <p className="muted-text">{item.organizationDetail}</p>
          <ul>{item.responsibilities.map((responsibility) => <li key={responsibility}>{responsibility}</li>)}</ul>
          {item.projectLinks?.length ? <ul className="experience-project-links" aria-label={`${item.organization} projects`}>{item.projectLinks.map((project) => <li key={project.href}><Link href={project.href}>{project.label}<span aria-hidden="true"> →</span></Link></li>)}</ul> : null}
        </article>
      </AnimatedContent>)}
    </ol>
  </section>;
}
