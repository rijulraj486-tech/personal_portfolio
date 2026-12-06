import type { MetadataRoute } from "next";
import { getProjects, getWebsiteSettings } from "@/sanity/lib/content";

export default async function sitemap(): Promise<MetadataRoute.Sitemap> {
  const [projects, settings] = await Promise.all([getProjects(), getWebsiteSettings()]);
  const baseUrl = settings.canonicalOrigin || "https://personal-portfolio-three-lime-59.vercel.app";
  const pages = ["", "/about", "/projects", "/research", "/experience", "/contact"];
  return [
    ...pages.map((path) => ({ url: `${baseUrl}${path}`, changeFrequency: "monthly" as const, priority: path === "" ? 1 : 0.7 })),
    ...projects.map((project) => ({ url: `${baseUrl}/projects/${project.slug}`, changeFrequency: "monthly" as const, priority: project.featured ? 0.8 : 0.6 })),
  ];
}
