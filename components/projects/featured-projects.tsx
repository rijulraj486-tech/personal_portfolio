import Image from "next/image";
import Link from "next/link";
import type { Project } from "@/types/project";
import { SectionHeading } from "@/components/ui/section-heading";
import SpotlightCard from "@/components/react-bits/SpotlightCard";
import { motionTokens } from "@/components/motion/tokens";

type FeaturedProjectsProps = Readonly<{ projects: readonly Project[] }>;

export function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const featured = ["cmsf-net", "mamba-radar-tracking", "university-library", "nyaya-mitra"]
    .map((slug) => projects.find((project) => project.slug === slug))
    .filter((project): project is Project => Boolean(project));
  if (!featured.length) return null;

  return <section className="featured-projects" id="selected-work" aria-labelledby="featured-projects-heading">

    <div className="featured-projects-inner">
      <SectionHeading id="featured-projects-heading" eyebrow="02 / Portfolio" title="Selected work." description="Research, intelligent systems, and software applications shaped through experimentation and engineering." />
      <div className="research-features">
        {featured.map((project, index) => {
          const isResearch = project.slug === "cmsf-net" || project.slug === "mamba-radar-tracking";
          const image = project.image ?? (project.slug === "university-library" ? "/image/concept-library-workflow.svg" : "/image/concept-nyaya-workflow.svg");
          const imageWidth = project.imageWidth ?? (project.slug === "cmsf-net" ? 1294 : project.slug === "mamba-radar-tracking" ? 806 : 1200);
          const imageHeight = project.imageHeight ?? (project.slug === "cmsf-net" ? 1298 : project.slug === "mamba-radar-tracking" ? 696 : 430);
          return <SpotlightCard as="article" reveal revealDelay={index * motionTokens.staggerMs} spotlightColor={motionTokens.spotlightColor} intensity={motionTokens.spotlightIntensity} spotlightSize={250} borderGlow={0.36} flare={false} grain={0} theme="light" className={`research-feature${isResearch ? " is-research" : ""}`} key={project.slug}>
            <Link className="research-feature-media" data-cover-fit={project.coverFit ?? (isResearch ? "contain" : "cover")} href={`/projects/${project.slug}`}>
              <Image src={image} alt={project.imageAlt ?? `${project.title} conceptual workflow diagram`} width={imageWidth} height={imageHeight} sizes="(max-width: 700px) 100vw, (max-width: 1100px) 50vw, 38vw" quality={95} style={project.coverPosition ? { objectPosition: project.coverPosition } : undefined} />
              {isResearch ? <span className="visual-caption">{project.slug === "cmsf-net" ? "NCLT trajectory evaluation" : "Single-target radar tracking · MSE over time"}</span> : null}
            </Link>
            <div className="research-feature-copy">
              <p className="feature-category">{isResearch ? "Research study" : project.categories[0]} <span>·</span> 0{index + 1}</p>
              <h3><Link href={`/projects/${project.slug}`}>{project.slug === "mamba-radar-tracking" ? "Mamba-Based Radar Tracking" : project.title.split(":")[0]}</Link></h3>
              <p>{project.shortDescription}</p>
              {project.cardHighlight ? <p className="feature-highlight">{project.cardHighlight}</p> : null}
              <ul className="feature-tags">{project.technologies.slice(0, 4).map((technology) => <li key={technology}>{technology}</li>)}</ul>
              <Link className="text-link" href={`/projects/${project.slug}`}>View case study <span aria-hidden="true">→</span></Link>
            </div>
          </SpotlightCard>;
        })}
      </div>
      <Link className="explore-projects" href="/projects"><span>Explore all nine projects</span><span aria-hidden="true">↗</span></Link>
    </div>
  </section>;
}
