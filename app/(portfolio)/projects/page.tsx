import type { Metadata } from "next";
import { GitHubRepositories } from "@/components/github/github-repositories";
import { ProjectsCatalogue } from "@/components/projects/projects-catalogue";
import { getProjects } from "@/sanity/lib/content";

export const metadata: Metadata = { title: "Projects", description: "Nine selected projects by Rijul Raj V across AI/ML research, full-stack development, and software applications.", alternates: { canonical: "/projects" }, openGraph: { title: "Selected Projects | Rijul Raj V", description: "Nine research, intelligent systems, and software projects." } };

export default async function ProjectsPage() {
  const projects = await getProjects();
  return <div className="projects-page"><section className="page-intro projects-page-intro" aria-labelledby="projects-heading"><p className="eyebrow">Selected work · 09 projects</p><h1 id="projects-heading">Engineering intelligent systems and useful software.</h1><p>Research, intelligent systems, and software applications demonstrating my approach to solving real-world problems through engineering and experimentation.</p></section><ProjectsCatalogue projects={projects} /><GitHubRepositories /></div>;
}
