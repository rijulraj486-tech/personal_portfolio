import type { Metadata } from "next";
import Link from "next/link";
import { EnlargableFigure } from "@/components/projects/enlargable-figure";
import { getProjects, getPublicProfile, getResearch } from "@/sanity/lib/content";
import type { Project } from "@/types/project";
import type { ResearchProject } from "@/types/research-project";

export const metadata: Metadata = {
  title: "Research",
  description: "Research on causal state estimation, sensor fusion, vehicle localization, and radar tracking, with evaluation context and limitations.",
  alternates: { canonical: "/research" },
  openGraph: { title: "Research | Rijul Raj V", description: "Academic research contributions, methods, findings, and evaluation context." },
};

function projectSlug(research: ResearchProject) {
  return research.relatedProjectSlug ?? research.url?.split("/").filter(Boolean).at(-1);
}

function getByline(research: ResearchProject) {
  if (research.authors?.trim()) return research.authors;
  const statusStart = research.description.indexOf("Peer-reviewed paper");
  return statusStart > 0 ? research.description.slice(0, statusStart).trim().replace(/\.$/, "") : undefined;
}

function researchFigures(research: ResearchProject, project?: Project) {
  if (research.figures?.length) return research.figures.map((figure) => ({ ...figure, alt: figure.alt || research.title, caption: figure.caption || research.title, width: figure.width || 1200, height: figure.height || 720 }));
  if (project?.caseStudyImages?.length) return project.caseStudyImages;
  return project?.image ? [{ src: project.image, alt: project.imageAlt || research.title, caption: project.imageCaption || research.title, width: project.imageWidth || 1200, height: project.imageHeight || 720 }] : [];
}

export default async function ResearchPage() {
  const [researchProjects, projectRecords, profile] = await Promise.all([getResearch(), getProjects(), getPublicProfile()]);
  const topics = [...new Set(researchProjects.flatMap((research) => research.topics).filter((topic) => !/^(first author|sdf\s)/i.test(topic)))];

  return <div className="research-page">
    <section className="page-intro research-page-intro" aria-labelledby="research-page-heading">
      <p className="eyebrow">Research and publications</p>
      <h1 id="research-page-heading">Causal learning for state estimation and sensing.</h1>
      <p>Research on sensor fusion and radar tracking, connecting sequential modeling with measurable evaluation. The studies below distinguish peer-reviewed work from a manuscript in preparation and document the scope of each experiment.</p>
    </section>

    {topics.length ? <section className="research-areas" aria-labelledby="research-areas-heading">
      <div><p className="eyebrow">Research areas</p><h2 id="research-areas-heading">Methods and application areas</h2></div>
      <ul className="tag-list">{topics.map((topic) => <li key={topic}>{topic}</li>)}</ul>
    </section> : null}

    <div className="research-study-list">
      {researchProjects.map((research, index) => {
        const slug = projectSlug(research);
        const project = projectRecords.find((item) => item.slug === slug);
        const figures = researchFigures(research, project);
        const byline = getByline(research);
        const findings = research.metrics?.length ? research.metrics : project?.slug === "mamba-radar-tracking" ? project.metrics ?? project.highlights : project?.highlights ?? [];
        const contribution = project?.contribution ?? [];
        const status = research.status ?? research.publicationStatus ?? research.presentationStatus ?? project?.status;
        return <article className="research-study" key={research.title}>
          <div className="research-study-header">
            <p className="eyebrow">Study 0{index + 1} · {research.organization ?? project?.context ?? "Research"}</p>
            <h2>{research.title}</h2>
            <p className="research-study-summary">{research.abstract ?? research.description ?? project?.shortDescription ?? ""}</p>
            <dl className="research-study-meta">
              {project?.role ? <div><dt>Role</dt><dd>{project.role}</dd></div> : null}
              {byline ? <div><dt>Authors</dt><dd>{byline}</dd></div> : null}
              {research.venue ? <div><dt>Venue</dt><dd>{research.venue}</dd></div> : null}
              {project?.supervisor ? <div><dt>Supervisor</dt><dd>{project.supervisor}</dd></div> : null}
              {research.date || project?.date ? <div><dt>Year</dt><dd>{research.date ?? project?.date}</dd></div> : null}
              {status ? <div className="research-study-status"><dt>Status</dt><dd>{status}</dd></div> : null}
            </dl>
          </div>

          <div className="research-study-body">
            <section aria-labelledby={`research-method-${index}`}>
              <p className="eyebrow">Contribution and method</p>
              <h3 id={`research-method-${index}`}>Research approach</h3>
              <p>{research.methodology ?? project?.description ?? research.description}</p>
              {contribution.length ? <ul className="research-contribution-list">{contribution.slice(0, 3).map((item) => <li key={item}>{item}</li>)}</ul> : null}
            </section>
            <section aria-labelledby={`research-evaluation-${index}`}>
              <p className="eyebrow">Experimental evidence</p>
              <h3 id={`research-evaluation-${index}`}>Findings and evaluation context</h3>
              {research.evaluationContext ? <p>{research.evaluationContext}</p> : project?.resultCaption ? <p>{project.resultCaption}</p> : project?.description ? <p>{project.description}</p> : null}
              {findings.length ? <ul className="research-findings-list">{findings.map((finding) => <li key={finding}>{finding}</li>)}</ul> : null}
            </section>
          </div>

          {research.limitations?.length ? <section className="research-study-limitations" aria-labelledby={`research-limitations-${index}`}><p className="eyebrow">Scope and limitations</p><h3 id={`research-limitations-${index}`}>What remains untested</h3><ul className="research-findings-list">{research.limitations.map((limitation) => <li key={limitation}>{limitation}</li>)}</ul></section> : null}

          {figures.map((figure) => <EnlargableFigure key={figure.src} className="research-study-figure" src={figure.src} alt={figure.alt} caption={figure.caption} width={figure.width} height={figure.height} fit={figure.fit} />)}
          <div className="research-study-actions">
            {slug ? <Link className="button button-secondary" href={`/projects/${slug}`}>Read the technical case study <span aria-hidden="true">→</span></Link> : null}
            {research.publicationUrl ? <a className="text-link" href={research.publicationUrl} target="_blank" rel="noreferrer">Publication <span aria-hidden="true">↗</span></a> : null}
            {research.githubUrl ? <a className="text-link" href={research.githubUrl} target="_blank" rel="noreferrer">Research code <span aria-hidden="true">↗</span></a> : null}
          </div>
        </article>;
      })}
    </div>

    <section className="research-contact-cta" aria-labelledby="research-contact-heading">
      <p className="eyebrow">Academic and professional contact</p>
      <h2 id="research-contact-heading">Discuss research or collaboration.</h2>
      {profile.email ? <p><a href={`mailto:${profile.email}`}>{profile.email}</a></p> : null}
      <Link className="button button-primary" href="/contact">Contact me <span aria-hidden="true">→</span></Link>
    </section>
  </div>;
}
