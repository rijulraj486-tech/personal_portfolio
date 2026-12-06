import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { motionTokens } from "@/components/motion/tokens";

type ProjectCardProps = Readonly<{ project: Project; showStatus?: boolean; reveal?: boolean; revealDelay?: number }>;

const projectNumbers: Record<string, string> = { "cmsf-net": "01", "mamba-radar-tracking": "02", "university-library": "03", "nyaya-mitra": "04", "academic-research-website": "05", "developer-portfolio": "06", voicecalc: "07", "online-class-monitoring": "08", "paddy-disease-detection": "09" };

export function ProjectCard({ project, showStatus = false, reveal = false, revealDelay = 0 }: ProjectCardProps) {
  const cardTitle = project.shortTitle ?? (project.slug === "cmsf-net" ? "CMSF-Net" : project.title);
  return (
    <SpotlightCard as="article" className="project-card" data-project={project.slug} reveal={reveal} revealDelay={revealDelay} spotlightColor={motionTokens.spotlightColor} intensity={motionTokens.spotlightIntensity} spotlightSize={250} borderGlow={0.3} flare={false} grain={0} theme="light">
      {project.image ? (
        <figure className="project-visual has-image" data-cover-fit={project.coverFit ?? "cover"}>
          <Image
            className="project-visual-image"
            src={project.image}
            alt={project.imageAlt ?? `${project.title} project visual`}
            fill
            sizes="(max-width: 700px) 100vw, (max-width: 900px) 50vw, 58vw"
            quality={95}
            style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined}
          />
          {project.imageCaption ? <figcaption className="sr-only">{project.imageCaption}</figcaption> : null}
        </figure>
      ) : (
        <div className="project-visual conceptual-visual">
          <div className="project-visual-art">
            <span className="project-visual-index">{projectNumbers[project.id] ?? "00"} / Concept</span>
            <strong>{project.architecture?.[0] ?? project.categories[0]}</strong>
            <span className="conceptual-arrow" aria-hidden="true">↓</span>
            <strong>{project.architecture?.[project.architecture.length - 1] ?? project.title}</strong>
          </div>
          <span className="conceptual-caption">Conceptual visual</span>
        </div>
      )}
      <div className="project-card-content">
        <div className="project-card-meta">
          <ul className="category-list" aria-label="Project categories">
            {project.categories.map((category) => <li key={category}>{category}</li>)}
          </ul>
        </div>
        <h3>{cardTitle}</h3>
        <p>{project.shortDescription}</p>
        {showStatus && project.status ? <p className="project-status">{project.status}</p> : null}
        <p className="project-card-highlight"><strong>Engineering highlight</strong>{" "}{project.cardHighlight ?? project.highlights[0]}</p>
        <ul className="tag-list project-tags" aria-label={`${project.title} technologies`}>
          {project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}
        </ul>
        <div className="project-links">
          <Link href={`/projects/${project.slug}`}>View Case Study <span aria-hidden="true">→</span></Link>
          {project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a> : null}
          {project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">Live site <span aria-hidden="true">↗</span></a> : null}
        </div>
      </div>
    </SpotlightCard>
  );
}
