import Link from "next/link";
import type { Project } from "@/types/project";
import type { ResearchProject } from "@/types/research-project";
import { SectionHeading } from "@/components/ui/section-heading";

type Props = { projects: readonly ResearchProject[]; projectRecords: readonly Project[] };

function relatedProject(research: ResearchProject, projects: readonly Project[]) {
  const slug = research.relatedProjectSlug ?? research.url?.split("/").filter(Boolean).at(-1);
  return projects.find((project) => project.slug === slug);
}

export function ResearchPreview({ projects, projectRecords }: Props) {
  if (!projects.length) return null;

  return <section className="home-section home-research-preview" aria-labelledby="research-heading">
    <div className="container">
      <SectionHeading id="research-heading" eyebrow="Research" title="Research highlights" description="Causal state estimation across sensor fusion and radar tracking." />
      <div className="research-preview-grid">
        {projects.map((research) => {
          const project = relatedProject(research, projectRecords);
          const detailHref = project ? `/projects/${project.slug}` : research.url;
          return <article className="research-preview-card" key={research.title}>
            <p className="eyebrow">{project?.context ?? research.organization ?? "Research"}</p>
            <h3>{research.title}</h3>
            <p>{project?.shortDescription ?? research.abstract ?? research.description}</p>
            <p className="research-preview-status">{project?.status ?? research.status ?? research.publicationStatus}</p>
            {project?.cardHighlight ? <p className="research-preview-result"><strong>Selected result</strong> {project.cardHighlight}</p> : null}
            <div className="research-preview-links">
              {detailHref ? <Link className="text-link" href={detailHref}>View study <span aria-hidden="true">→</span></Link> : null}
            </div>
          </article>;
        })}
      </div>
      <Link className="text-link research-preview-action" href="/research">View research <span aria-hidden="true">→</span></Link>
    </div>
  </section>;
}
