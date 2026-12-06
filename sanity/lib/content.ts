import { sanityClient } from "./client";
import type { Project } from "@/types/project";
import type { Experience } from "@/types/experience";
import type { ResearchProject } from "@/types/research-project";
import type { Certification } from "@/lib/certifications";
import type { Education } from "@/types/education";
import type { SkillGroup } from "@/lib/skills";

type SanityProject = Partial<Omit<Project, "slug" | "results">> & { _id: string; slug?: string; imageUrl?: string; coverUrl?: string; coverImage?: { asset?: { url?: string } }; period?: string; organization?: string; results?: string[]; contributions?: string[]; gallery?: Project["caseStudyImages"]; architectureImage?: Project["architectureImage"]; legacyData?: Partial<Project> };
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
  const rows = await fetchSanity<SanityProject[]>(`*[_type == "project" && defined(slug.current)] | order(order asc) { ..., "slug": slug.current, "coverUrl": coalesce(coverImage.asset->url, imageUrl), "architectureImage": select(defined(architectureImage) => {"src": coalesce(architectureImage.image.asset->url, architectureImage.imageUrl, architectureImage.src), "alt": architectureImage.alt, "caption": architectureImage.caption, "width": coalesce(architectureImage.image.asset->metadata.dimensions.width, architectureImage.width), "height": coalesce(architectureImage.image.asset->metadata.dimensions.height, architectureImage.height)}, null), "gallery": gallery[]{..., "src": coalesce(image.asset->url, imageUrl, asset->url, src), "alt": coalesce(altText, image.asset->altText, asset->altText, alt), "caption": coalesce(caption, caption), "width": coalesce(image.asset->metadata.dimensions.width, asset->metadata.dimensions.width, width), "height": coalesce(image.asset->metadata.dimensions.height, asset->metadata.dimensions.height, height)} }`, "project");
  if (rows === null) return [];
  return rows.map((row) => ({ ...row.legacyData, ...row, id: row._id.replace(/^portfolio-project-/, ""), slug: row.slug ?? "", title: row.title ?? row.legacyData?.title ?? "", shortDescription: row.shortDescription ?? row.legacyData?.shortDescription ?? "", description: row.description ?? row.legacyData?.description ?? "", categories: row.categories ?? row.legacyData?.categories ?? [], technologies: row.technologies ?? row.legacyData?.technologies ?? [], highlights: row.highlights ?? row.legacyData?.highlights ?? [], featured: row.featured ?? row.legacyData?.featured ?? false, image: row.coverUrl ?? row.imageUrl ?? row.legacyData?.image, imageAlt: row.imageAlt ?? row.legacyData?.imageAlt, imageCaption: row.imageCaption ?? row.legacyData?.imageCaption, coverFit: row.coverFit ?? row.legacyData?.coverFit, coverPosition: row.coverPosition ?? row.legacyData?.coverPosition, architectureImage: row.architectureImage ?? row.legacyData?.architectureImage, caseStudyImages: row.gallery ?? row.legacyData?.caseStudyImages, implementation: row.implementation ?? row.legacyData?.implementation, context: row.organization ?? row.legacyData?.context, date: row.period ?? row.legacyData?.date, role: row.role ?? row.legacyData?.role, status: row.status ?? row.legacyData?.status, supervisor: row.supervisor ?? row.legacyData?.supervisor, contribution: row.contributions ?? row.legacyData?.contribution, metrics: Array.isArray(row.results) ? row.results : row.legacyData?.metrics ?? [], results: row.legacyData?.results ?? [], limitations: row.limitations ?? row.legacyData?.limitations } as Project)).filter((row) => row.slug);
}
export type AboutBannerContent = { visible?: boolean; label?: string; headline?: string; highlight?: string; description?: string; portraitUrl?: string; portraitAlt?: string; ctaLabel?: string; ctaDestination?: string };
export type PublicProfile = { name: string; title: string; email: string; linkedInUrl: string; githubUrl: string; location: string; introduction: string; homepageAboutSummary: string; heroHeadline: string; heroDescription: string; heroBackgroundUrl: string; aboutIntroduction: string; professionalNarrative: string; aboutBiography: string; aboutTitle: string; additionalContent: string; interests: readonly string[]; domains: readonly string[]; portraitUrl: string; heroPortraitUrl?: string; secondaryPortraitUrl: string; aboutPortraitUrl: string; aboutBanner?: AboutBannerContent; primaryActionLabel: string; primaryActionUrl: string; secondaryActionLabel: string; secondaryActionUrl: string; researchHighlight: string; availability: string; resumeUrl?: string | null; contactHeading: string; contactDescription: string; footerText: string };
export async function getPublicProfile(): Promise<PublicProfile> {
  const rows = await fetchSanity<Array<Partial<PublicProfile> & { contact?: Partial<PublicProfile>; about?: Partial<PublicProfile>; resume?: { enabled?: boolean; url?: string } }>>(`*[_type == "profile" && _id == "profile"] { "name": fullName, "title": designation, email, linkedInUrl, githubUrl, location, introduction, homepageAboutSummary, heroHeadline, heroDescription, "heroBackgroundUrl": heroBackground.asset->url, domains, "heroPortraitUrl": portrait.asset->url, "portraitUrl": coalesce(portrait.asset->url, portraitUrl), primaryActionLabel, primaryActionUrl, secondaryActionLabel, secondaryActionUrl, researchHighlight, availability, "about": *[_type == "about" && _id == "about"][0]{"aboutTitle": sectionTitle, "aboutBiography": biography, "aboutIntroduction": professionalIntroduction, "professionalNarrative": professionalNarrative, additionalContent, location, "aboutPortraitUrl": coalesce(aboutPortrait.asset->url, aboutPortraitUrl), aboutBanner { visible, label, headline, highlight, description, "portraitUrl": portrait.asset->url, portraitAlt, ctaLabel, ctaDestination }, interests}, "contact": *[_type == "contact"][0]{email, linkedInUrl, githubUrl, location, availability, "contactHeading": heading, "contactDescription": description, footerText}, "resume": *[_id == "resume"][0]{"enabled": publicDownloadEnabled, "url": file.asset->url} }`, "profile");
  if (rows === null) return emptyProfile();
  const row = { ...rows[0], ...rows[0]?.about, ...rows[0]?.contact };
  if (!rows[0]) return emptyProfile();
  const resumeUrl = row.resume?.enabled ? row.resume.url : null;
  return { name: row.name ?? "", title: row.title ?? "", email: row.email ?? "", linkedInUrl: row.linkedInUrl ?? "", githubUrl: row.githubUrl ?? "", location: row.location ?? "", introduction: row.introduction ?? "", homepageAboutSummary: row.homepageAboutSummary ?? "", heroHeadline: row.heroHeadline ?? "", heroDescription: row.heroDescription ?? "", heroBackgroundUrl: row.heroBackgroundUrl ?? "", aboutIntroduction: row.aboutIntroduction ?? "", professionalNarrative: row.professionalNarrative ?? "", aboutBiography: row.aboutBiography ?? "", aboutTitle: row.aboutTitle ?? "", additionalContent: row.additionalContent ?? "", interests: row.interests ?? [], domains: row.domains ?? [], portraitUrl: row.portraitUrl ?? "", heroPortraitUrl: row.heroPortraitUrl ?? "", secondaryPortraitUrl: row.secondaryPortraitUrl ?? "", aboutPortraitUrl: row.aboutPortraitUrl ?? "", aboutBanner: row.aboutBanner, primaryActionLabel: row.primaryActionLabel ?? "", primaryActionUrl: row.primaryActionUrl ?? "", secondaryActionLabel: row.secondaryActionLabel ?? "", secondaryActionUrl: row.secondaryActionUrl ?? "", researchHighlight: row.researchHighlight ?? "", availability: row.availability ?? "", resumeUrl, contactHeading: row.contactHeading ?? "", contactDescription: row.contactDescription ?? "", footerText: row.footerText ?? "" };
}
function emptyProfile(): PublicProfile { return { name: "", title: "", email: "", linkedInUrl: "", githubUrl: "", location: "", introduction: "", homepageAboutSummary: "", heroHeadline: "", heroDescription: "", heroBackgroundUrl: "", aboutIntroduction: "", professionalNarrative: "", aboutBiography: "", aboutTitle: "", additionalContent: "", interests: [], domains: [], portraitUrl: "", secondaryPortraitUrl: "", aboutPortraitUrl: "", primaryActionLabel: "", primaryActionUrl: "", secondaryActionLabel: "", secondaryActionUrl: "", researchHighlight: "", availability: "", resumeUrl: null, contactHeading: "", contactDescription: "", footerText: "" }; }
export async function getProject(slug: string): Promise<Project | undefined> { return (await getProjects()).find((project) => project.slug === slug); }
export async function getSkills(): Promise<readonly SkillGroup[]> {
  const rows = await fetchSanity<Array<{ title: string; description?: string; skills?: string[]; projects?: string[]; featuredLogos?: Array<{ name?: string; logoPath?: string; src?: string }> }>>(`*[_type == "skillCategory"] | order(order asc) { title, description, skills, "projects": projectSlugs, "featuredLogos": featuredLogos[]{name, logoPath, "src": coalesce(logo.asset->url, logoPath)} }`, "skillCategory");
  return rows === null ? [] : rows.map((row) => ({ title: row.title, description: row.description ?? "", skills: row.skills ?? [], projects: row.projects ?? [], featuredLogos: row.featuredLogos?.map((logo) => ({ name: logo.name ?? "Technology", src: logo.src ?? "" })) } as SkillGroup));
}
export async function getExperience(): Promise<readonly Experience[]> {
  const rows = await fetchSanity<Experience[]>(`*[_type == "experience"] | order(order asc) { organization, organizationDetail, location, "role": coalesce(position, role), period, summary, responsibilities, projectLinks }`, "experience");
  return rows ?? [];
}
export async function getResearch(): Promise<readonly ResearchProject[]> {
  const rows = await fetchSanity<ResearchProject[]>(`*[_type == "research"] | order(order asc) { title, shortTitle, authors, organization, venue, publicationStatus, presentationStatus, date, abstract, methodology, evaluationContext, metrics, limitations, "figures": figures[]{..., "src": coalesce(image.asset->url, imageUrl, asset->url, src), "alt": coalesce(altText, image.asset->altText, asset->altText, alt), "caption": caption, "width": coalesce(image.asset->metadata.dimensions.width, asset->metadata.dimensions.width, width), "height": coalesce(image.asset->metadata.dimensions.height, asset->metadata.dimensions.height, height)}, doi, publicationUrl, githubUrl, relatedProjectSlug, description, topics, url, status }`, "research");
  return rows ?? [];
}
export async function getCertifications(): Promise<readonly Certification[]> {
  const rows = await fetchSanity<Array<Certification & { imageUrl?: string; verificationUrl?: string; issueDate?: string; image?: { asset?: { url?: string } } }>>(`*[_type == "certification"] | order(order asc) { ..., "image": image.asset->url }`, "certification");
  return (rows ?? []).map((row) => ({ ...row, image: typeof row.image === "string" ? row.image : row.imageUrl ?? "", earned: row.issueDate ?? row.earned, url: row.verificationUrl ?? row.url }));
}
export async function getEducation(): Promise<readonly Education[]> {
  const rows = await fetchSanity<Education[]>(`*[_type == "education"] | order(order asc) { degree, specialization, institution, university, startDate, completionDate, academicStatus, location, description }`, "education");
  return (rows ?? []).map((row) => ({
    ...row,
    location: row.location?.replace(/\s+·\s+\d{4}(?:[-–—]\d{4})?$/, ""),
    specialization: row.specialization ?? row.degree.match(/\bin\s+(.+)$/i)?.[1],
    startDate: row.startDate ?? row.location?.match(/\s+·\s+(\d{4})[-–—]\d{4}$/)?.[1],
    completionDate: row.completionDate ?? row.location?.match(/\s+·\s+\d{4}[-–—](\d{4})$/)?.[1],
    description: row.description ?? `${row.degree}${row.institution ? ` at ${row.institution}` : ""}${row.university && !row.institution?.includes(row.university) ? `, ${row.university}` : ""}${row.location ? `, ${row.location}` : ""}${row.startDate || row.completionDate ? ` (${[row.startDate, row.completionDate].filter(Boolean).join("–")})` : ""}.`,
  }));
}
export type WebsiteSettings = { title: string; description: string; canonicalOrigin: string; socialImageUrl?: string };
export async function getWebsiteSettings(): Promise<WebsiteSettings> {
  const rows = await fetchSanity<Array<WebsiteSettings>>(`*[_type == "siteSettings" && _id == "siteSettings"] { "title": siteTitle, "description": metaDescription, canonicalOrigin, "socialImageUrl": socialImage.asset->url }`, "siteSettings");
  if (rows === null) return { title: "Rijul Raj V | Software Engineer & AI/ML Developer", description: "M.Sc. Computer Science graduate with expertise in software engineering, applied AI/ML, PyTorch, sensor fusion, and full-stack development, with research experience at NIT Calicut.", canonicalOrigin: "https://personal-portfolio-three-lime-59.vercel.app" };
  return rows[0] ?? { title: "", description: "", canonicalOrigin: "https://personal-portfolio-three-lime-59.vercel.app" };
}
