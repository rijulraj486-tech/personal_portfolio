import type { Metadata } from "next";
import { notFound, redirect } from "next/navigation";
import { ProjectCaseStudy } from "@/components/projects/project-case-study";
import { getProject, getProjects } from "@/sanity/lib/content";
import { getWebsiteSettings } from "@/sanity/lib/content";

type ProjectDetailPageProps = { params: Promise<{ slug: string }> };

export const dynamicParams = true;

export async function generateMetadata({ params }: ProjectDetailPageProps): Promise<Metadata> {
  const { slug } = await params;
  const [project, settings] = await Promise.all([getProject(slug === "portfolio-website-legacy" ? "developer-portfolio" : slug), getWebsiteSettings()]);
  const title = project?.seoTitle || project?.title;
  const description = project?.seoDescription || project?.shortDescription;
  const origin = settings.canonicalOrigin || "https://personal-portfolio-three-lime-59.vercel.app";
  return project ? { title, description, alternates: { canonical: new URL(`/projects/${project.slug}`, origin).toString() }, openGraph: { title: `${title} | Rijul Raj V`, description, type: "article" } } : {};
}

export default async function ProjectDetailPage({ params }: ProjectDetailPageProps) {
  const { slug } = await params;
  if (slug === "portfolio-website-legacy") redirect("/projects/developer-portfolio");
  const project = await getProject(slug);
  if (!project) notFound();
  const projects = await getProjects();
  const related = projects.filter((item) => item.slug !== slug && item.categories.some((category) => project.categories.includes(category))).slice(0, 2);
  return <ProjectCaseStudy project={project} related={related} />;
}
