import { sanityClient } from "./client";
import type { Project } from "@/types/project";
import type { Experience } from "@/types/experience";
import type { ResearchProject } from "@/types/research-project";
import type { Certification } from "@/lib/certifications";
import type { Education } from "@/types/education";
import type { SkillGroup } from "@/lib/skills";

type SanityProject = Partial<Omit<Project, "slug">> & { _id: string; slug?: string; imageUrl?: string; coverUrl?: string; coverImage?: { asset?: { url?: string } }; period?: string; contributions?: string[]; legacyData?: Partial<Project> };
async function fetchSanity<T>(query: string, tag: string, params: Record<string, string> = {}): Promise<T | null> {
  if (!sanityClient) return null;
  try {
    return await sanityClient.withConfig({ useCdn: false }).fetch<T>(query, params, { next: { revalidate: 300, tags: [`sanity:${tag}`, "sanity:portfolio"] } });
  } catch (error) {
    console.error(`Sanity content request failed (${tag}); refusing to serve bundled fallback content while CMS is configured.`, error instanceof Error ? error.message : "Unknown error");
    throw error;
  }
}

export async function getProjects(): Promise<readonly Project[]> {
  const rows = await fetchSanity<SanityProject[]>(`*[_type == "project" && defined(slug.current)] | order(order asc) { ..., "slug": slug.current, "coverUrl": coalesce(coverImage.asset->url, imageUrl) }`, "project");
  if (rows === null) return [];
  return rows.map((row) => ({ ...row.legacyData, ...row, id: row._id.replace(/^portfolio-project-/, ""), slug: row.slug ?? "", title: row.title ?? "", shortDescription: row.shortDescription ?? "", description: row.description ?? "", categories: row.categories ?? [], technologies: row.technologies ?? [], highlights: row.highlights ?? [], featured: row.featured ?? false, image: row.coverUrl ?? row.image, contribution: row.contributions ?? row.contribution } as Project)).filter((row) => row.slug);
}
export type PublicProfile = { name: string; title: string; email: string; linkedInUrl: string; githubUrl: string; location: string; introduction: string; aboutIntroduction: string; aboutBiography: string; aboutTitle: string; additionalContent: string; domains: readonly string[]; portraitUrl: string; secondaryPortraitUrl: string; primaryActionLabel: string; primaryActionUrl: string; researchHighlight: string; availability: string; resumeUrl?: string | null; contactHeading: string; contactDescription: string; footerText: string };
export async function getPublicProfile(): Promise<PublicProfile> {
  const rows = await fetchSanity<Array<Partial<PublicProfile> & { contact?: Partial<PublicProfile>; about?: Partial<PublicProfile>; resume?: { enabled?: boolean; url?: string } }>>(`*[_type == "profile" && _id == "profile"] { "name": fullName, "title": designation, email, linkedInUrl, githubUrl, location, introduction, domains, "portraitUrl": coalesce(portrait.asset->url, portraitUrl), primaryActionLabel, primaryActionUrl, researchHighlight, availability, "about": *[_type == "about" && _id == "about"][0]{"aboutTitle": sectionTitle, "aboutBiography": biography, "aboutIntroduction": professionalIntroduction, additionalContent, location, "secondaryPortraitUrl": coalesce(secondaryPortrait.asset->url, secondaryPortraitUrl), interests}, "contact": *[_type == "contact"][0]{email, linkedInUrl, githubUrl, location, availability, "contactHeading": heading, "contactDescription": description, footerText}, "resume": *[_id == "resume"][0]{"enabled": publicDownloadEnabled, "url": file.asset->url} }`, "profile");
  if (rows === null) return emptyProfile();
  const row = { ...rows[0], ...rows[0]?.about, ...rows[0]?.contact };
  if (!rows[0]) return emptyProfile();
  const resumeUrl = row.resume?.enabled ? row.resume.url : null;
  return { name: row.name ?? "", title: row.title ?? "", email: row.email ?? "", linkedInUrl: row.linkedInUrl ?? "", githubUrl: row.githubUrl ?? "", location: row.location ?? "", introduction: row.introduction ?? "", aboutIntroduction: row.aboutIntroduction ?? "", aboutBiography: row.aboutBiography ?? "", aboutTitle: row.aboutTitle ?? "", additionalContent: row.additionalContent ?? "", domains: row.domains ?? [], portraitUrl: row.portraitUrl ?? "", secondaryPortraitUrl: row.secondaryPortraitUrl ?? "", primaryActionLabel: row.primaryActionLabel ?? "", primaryActionUrl: row.primaryActionUrl ?? "", researchHighlight: row.researchHighlight ?? "", availability: row.availability ?? "", resumeUrl, contactHeading: row.contactHeading ?? "", contactDescription: row.contactDescription ?? "", footerText: row.footerText ?? "" };
}
function emptyProfile(): PublicProfile { return { name: "", title: "", email: "", linkedInUrl: "", githubUrl: "", location: "", introduction: "", aboutIntroduction: "", aboutBiography: "", aboutTitle: "", additionalContent: "", domains: [], portraitUrl: "", secondaryPortraitUrl: "", primaryActionLabel: "", primaryActionUrl: "", researchHighlight: "", availability: "", resumeUrl: null, contactHeading: "", contactDescription: "", footerText: "" }; }
export async function getProject(slug: string): Promise<Project | undefined> { return (await getProjects()).find((project) => project.slug === slug); }
export async function getSkills(): Promise<readonly SkillGroup[]> {
  const rows = await fetchSanity<Array<{ title: string; description?: string; skills?: string[]; projects?: string[]; featuredLogos?: Array<{ name?: string; logoPath?: string; src?: string }> }>>(`*[_type == "skillCategory"] | order(order asc) { title, description, skills, "projects": projectSlugs, "featuredLogos": featuredLogos[]{name, logoPath, "src": coalesce(logo.asset->url, logoPath)} }`, "skillCategory");
  return rows === null ? [] : rows.map((row) => ({ title: row.title, description: row.description ?? "", skills: row.skills ?? [], projects: row.projects ?? [], featuredLogos: row.featuredLogos?.map((logo) => ({ name: logo.name ?? "Technology", src: logo.src ?? "" })) } as SkillGroup));
}
export async function getExperience(): Promise<readonly Experience[]> {
  const rows = await fetchSanity<Experience[]>(`*[_type == "experience"] | order(order asc) { organization, organizationDetail, location, "role": coalesce(position, role), period, responsibilities, projectLinks }`, "experience");
  return rows ?? [];
}
export async function getResearch(): Promise<readonly ResearchProject[]> {
  const rows = await fetchSanity<ResearchProject[]>(`*[_type == "research"] | order(order asc) { title, description, topics, url, status }`, "research");
  return rows ?? [];
}
export async function getCertifications(): Promise<readonly Certification[]> {
  const rows = await fetchSanity<Array<Certification & { imageUrl?: string; verificationUrl?: string; issueDate?: string; image?: { asset?: { url?: string } } }>>(`*[_type == "certification"] | order(order asc) { ..., "image": image.asset->url }`, "certification");
  return (rows ?? []).map((row) => ({ ...row, image: typeof row.image === "string" ? row.image : row.imageUrl ?? "", earned: row.issueDate ?? row.earned, url: row.verificationUrl ?? row.url }));
}
export async function getEducation(): Promise<readonly Education[]> {
  const rows = await fetchSanity<Education[]>(`*[_type == "education"] | order(order asc) { degree, institution, location }`, "education");
  return rows ?? [];
}
export type WebsiteSettings = { title: string; description: string; canonicalOrigin: string; socialImageUrl?: string };
export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  const rows = await fetchSanity<Array<WebsiteSettings>>(`*[_type == "siteSettings" && _id == "siteSettings"] { "title": siteTitle, "description": metaDescription, canonicalOrigin, "socialImageUrl": socialImage.asset->url }`, "siteSettings");
  if (rows === null) return { title: "Rijul Raj V | Software Engineer & AI/ML Developer", description: "M.Sc. Computer Science graduate with expertise in software engineering, applied AI/ML, PyTorch, sensor fusion, and full-stack development, with research experience at NIT Calicut.", canonicalOrigin: "https://personal-portfolio-three-lime-59.vercel.app" };
  return rows[0] ?? { title: "", description: "", canonicalOrigin: "https://personal-portfolio-three-lime-59.vercel.app" };
}
