import type { Project } from "@/types/project";
import { ProjectCard } from "./project-card";
import { motionTokens } from "@/components/motion/tokens";
type ProjectGridProps = Readonly<{ projects: readonly Project[]; showStatus?: boolean; reveal?: boolean }>;
export function ProjectGrid({ projects, showStatus = false, reveal = false }: ProjectGridProps) { return <div className="project-grid">{projects.map((project, index) => <ProjectCard key={project.id} project={project} showStatus={showStatus} reveal={reveal} revealDelay={Math.min(index, 4) * (motionTokens.staggerMs * 0.75)} />)}</div>; }
