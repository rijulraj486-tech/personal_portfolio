import Link from "next/link";
import type { Project } from "@/types/project";
import { ProjectCard } from "./project-card";
import { EnlargableFigure } from "./enlargable-figure";
import { SplitText } from "@/components/motion/split-text";
import { CountUp } from "@/components/motion/count-up";
import { AnimatedContent } from "@/components/motion/animated-content";

type Props = { project: Project; related: readonly Project[] };

export function ProjectCaseStudy({ project, related }: Props) {
  const isResearch = project.slug === "cmsf-net" || project.slug === "mamba-radar-tracking";
  const isCmsf = project.slug === "cmsf-net";
  const isRadar = project.slug === "mamba-radar-tracking";
  const imageWidth = project.imageWidth ?? (isCmsf ? 1294 : isRadar ? 806 : 1200);
  const imageHeight = project.imageHeight ?? (isCmsf ? 1298 : isRadar ? 696 : project.slug === "university-library" || project.slug === "nyaya-mitra" ? 430 : 740);

  return <article className={`project-detail${isResearch ? " research-case-study" : ""}`}>
    <nav className="breadcrumbs" aria-label="Breadcrumb"><Link href="/">Home</Link><span aria-hidden="true">/</span><Link href="/projects">Projects</Link><span aria-hidden="true">/</span><span aria-current="page">{project.title}</span></nav>
    <div className={`case-study-intro${isResearch ? ' case-study-intro--research' : ' case-study-intro--software'}`}>

    <AnimatedContent as="header" className="case-study-header">
      <p className="eyebrow">{project.context ?? "Project case study"}</p>
      <h1>{isCmsf ? "CMSF-Net" : project.title}</h1>
      {isCmsf ? <p className="case-study-subtitle">{project.title}</p> : null}
      <p className="project-summary">{project.shortDescription}</p>
      <dl className="case-study-meta">
        {project.role ? <div><dt>Role</dt><dd>{project.role}</dd></div> : null}
        {project.date ? <div><dt>Date</dt><dd>{project.date}</dd></div> : null}
        {project.supervisor ? <div><dt>Supervisor</dt><dd>{project.supervisor}</dd></div> : null}
        {project.status ? <div className="case-study-meta-status"><dt>Status</dt><dd>{project.status}</dd></div> : null}
      </dl>
      <ul className="category-list" aria-label="Project categories">{project.categories.map((category) => <li key={category}>{category}</li>)}</ul>
    </AnimatedContent>
    </div>

    {isCmsf ? <AnimatedContent className="case-study-metrics cmsf-metrics" aria-label="Key CMSF-Net results">
      <div><strong><CountUp value={5.48} decimals={2} suffix=" m" /></strong><span>mean test RMSE across three held-out NCLT trajectories</span></div>
      <div><strong><CountUp value={31.5} decimals={1} suffix="%" /></strong><span>lower RMSE than the KalmanNet reference</span></div>
      <div><strong>5.87 m</strong><span>twelve-fold cross-validation mean test RMSE</span></div>
      <div><strong><CountUp value={428367} /></strong><span>model parameters</span></div>
    </AnimatedContent> : null}
    {isRadar ? <div className="case-study-metrics" aria-label="Key radar tracker results">
      <div><strong>−17.286 ± 0.020 dB</strong><span>aggregate six-state test MSE · 1,024 held-out trajectories</span></div>
      <div><strong>0.2293 km</strong><span>position RMSE on the reported test setup</span></div>
      <div><strong>0.0498 km/s</strong><span>velocity RMSE; KalmanNet leads on acceleration</span></div>
      <div><strong>619,014</strong><span>model parameters reported in the manuscript</span></div>
    </div> : null}
    {isRadar ? <p className="radar-result-context">The aggregate score is mean ± standard deviation over five learned-model seeds. KalmanNet scores −16.223 ± 0.226 dB; the corrected EKF diagnostic reference scores −15.915 dB. Lower MSE is better.</p> : null}

    {project.image && !isRadar ? <AnimatedContent className="case-study-media-motion"><EnlargableFigure className="case-study-media" src={project.image} alt={project.imageAlt ?? `${project.title} project image`} caption={project.imageCaption ?? `${project.title} project figure.`} width={imageWidth} height={imageHeight} /></AnimatedContent> : null}
    <AnimatedContent as="section" className="case-study-section"><p className="eyebrow">Overview</p><h2><SplitText text="Project overview" /></h2><p>{project.description}</p></AnimatedContent>
    {project.implementation ? <AnimatedContent as="section" className="case-study-section"><p className="eyebrow">Technical implementation</p><h2>How the system is built.</h2><p>{project.implementation}</p></AnimatedContent> : null}

    {isRadar ? <section className="case-study-section radar-method"><p className="eyebrow">Research method</p><h2>Geometry first, then a learned correction.</h2><div className="radar-method-grid"><p>Each range–bearing observation is converted to Cartesian position and combined with finite differences, an initial state, and a closed-form coarse estimate. The 21-channel sequence is standardized using training-set statistics only.</p><p>A 128-dimensional embedding passes through three forward-only residual Mamba blocks. An MLP predicts a six-state residual that is added to the coarse estimate. The causal design keeps the estimate at time <em>t</em> independent of future measurements.</p></div><p className="radar-scope-note"><strong>Evaluation scope.</strong> The draft covers synthetic single-target sequences with one observation per step, no clutter, and no missed detections. Multi-target association is future work; GNN and GOSPA evaluations are not reported here.</p></section> : null}

    {project.architecture?.length ? <AnimatedContent as="section" className="case-study-section"><p className="eyebrow">System design</p><h2><SplitText text="System architecture" /></h2>{project.architectureImage ? <EnlargableFigure className="architecture-figure" src={project.architectureImage.src} alt={project.architectureImage.alt} caption={project.architectureImage.caption} width={project.architectureImage.width} height={project.architectureImage.height} /> : <figure className="architecture-figure"><div className="architecture-flow">{project.architecture.map((step, index) => <div className="architecture-step" key={step}><span>{step}</span>{index < project.architecture!.length - 1 ? <b aria-hidden="true">→</b> : null}</div>)}</div><figcaption>Conceptual system flow based on the described project scope.</figcaption></figure>}</AnimatedContent> : null}

    {project.caseStudyImages?.length ? <section className={`case-study-section case-study-gallery${isRadar ? " radar-gallery" : ""}`}>
      <p className="eyebrow">{isResearch ? "Research figures" : "Project screenshots"}</p>
      <h2>{isCmsf ? "Architecture detail and held-out results." : isRadar ? "Where the tracker performs — and where it needs work." : "Application evidence."}</h2>
      <div className="research-figure-grid">{project.caseStudyImages.map((figure) => <EnlargableFigure className="research-figure" key={figure.src} src={figure.src} alt={figure.alt} caption={figure.caption} width={figure.width} height={figure.height} fit={figure.fit} />)}</div>
    </section> : null}

    {isRadar ? <section className="case-study-section radar-limitations"><p className="eyebrow">Limitations &amp; next steps</p><h2>Strong position and velocity estimates; acceleration remains open.</h2><p>On the reported test setup, Mamba leads the learned and filter baselines on aggregate six-state MSE, position error, and velocity error. KalmanNet has lower acceleration RMSE (0.0091 km/s² versus 0.0316 km/s² for Mamba). Validation diagnostics also show the Mamba acceleration error increasing in the final third of the sequence.</p><p>The manuscript proposes acceleration-aware training, independent test pools, longer horizons, measured radar data, multi-target association, and offline smoothing as future evaluation areas. These extensions are not presented as completed results.</p></section> : null}

    {project.highlights.length ? <AnimatedContent as="section" className="case-study-section"><p className="eyebrow">Project scope</p><h2><SplitText text="Key features and evidence" /></h2><ul className="project-highlights">{project.highlights.map((item) => <li key={item}>{item}</li>)}</ul></AnimatedContent> : null}
    {project.contribution?.length ? <AnimatedContent as="section" className="case-study-section"><p className="eyebrow">Contribution</p><h2><SplitText text="My role and contributions" /></h2><ul className="project-highlights">{project.contribution.map((item) => <li key={item}>{item}</li>)}</ul></AnimatedContent> : null}
    {project.limitations?.length ? <section className="case-study-section"><p className="eyebrow">Limitations and evidence notes</p><h2>What the available material establishes.</h2><ul className="project-highlights">{project.limitations.map((item) => <li key={item}>{item}</li>)}</ul></section> : null}
    <AnimatedContent as="section" className="case-study-section"><p className="eyebrow">Technology</p><h2><SplitText text="Tools and methods" /></h2><ul className="tag-list">{project.technologies.map((technology) => <li key={technology}>{technology}</li>)}</ul></AnimatedContent>
    {project.githubUrl || project.liveUrl ? <section className="case-study-section"><p className="eyebrow">Project links</p><h2>Explore the work</h2><div className="project-links">{project.githubUrl ? <a href={project.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a> : null}{project.liveUrl ? <a href={project.liveUrl} target="_blank" rel="noreferrer">Live demo <span aria-hidden="true">↗</span></a> : null}</div></section> : null}
    {related.length ? <nav className="related-projects" aria-labelledby="related-projects-heading"><p className="eyebrow">Continue exploring</p><h2 id="related-projects-heading">Related projects</h2><div className="related-project-list">{related.map((item) => <ProjectCard key={item.slug} project={item} />)}</div></nav> : null}
    <Link className="back-link" href="/projects"><span aria-hidden="true">←</span> Back to Projects</Link>
  </article>;
}
