import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "next-sanity";
import { projects } from "../lib/projects";
import { skillGroups } from "../lib/skills";
import { experiences } from "../lib/experience";
import { researchProjects } from "../lib/research-projects";
import { certifications } from "../lib/certifications";
import { education } from "../lib/education";
import { profile } from "../lib/profile";

async function main() {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
  const token = process.env.SANITY_API_WRITE_TOKEN;
  const dryRun = process.argv.includes("--dry-run");
  if (!projectId) throw new Error("Set NEXT_PUBLIC_SANITY_PROJECT_ID in .env.local before migration.");

  const docs: Record<string, unknown>[] = [
    { _id: "profile", _type: "profile", fullName: profile.name, designation: profile.title, introduction: "Building intelligent systems. Engineering reliable software.", domains: ["Applied AI/ML", "Software Engineering", "Full-Stack Development"], availability: "Open to opportunities", portraitUrl: "/image/portfolio-hero-cee1c1899c8b.webp", imageAlt: "Rijul Raj", researchHighlight: "CMSF-Net · SDF 2026 · 31.5% lower RMSE vs KalmanNet", contactCard: profile.email, primaryActionLabel: "Explore My Work", primaryActionUrl: "#selected-work" },
    { _id: "about", _type: "about", sectionTitle: "Curiosity meets engineering.", biography: "I am an M.Sc. Computer Science graduate with experience across software engineering, applied artificial intelligence, and full-stack development. My work combines research-driven problem-solving with reliable, maintainable software engineering.", professionalIntroduction: "I build intelligent systems and reliable applications by combining research with engineering.", location: profile.location, interests: ["Software Engineering", "Applied AI & Machine Learning", "Full-Stack Development"], secondaryPortraitUrl: "/image/profile-portrait.jpg" },
    ...projects.map((p, index) => ({ _id: `portfolio-project-${p.slug}`, _type: "project", title: p.title, shortTitle: p.slug === "cmsf-net" ? "CMSF-Net" : p.title, slug: { _type: "slug", current: p.slug }, categories: p.categories, shortDescription: p.shortDescription, description: p.description, status: p.status, period: p.date, organization: p.context, role: p.role, featured: p.featured, order: index, imageUrl: p.image, imageAlt: p.imageAlt, imageCaption: p.imageCaption, highlights: p.highlights, technologies: p.technologies, githubUrl: p.githubUrl, liveUrl: p.liveUrl, contributions: p.contribution, results: p.metrics, architecture: p.architecture, seoTitle: p.title.slice(0, 60), seoDescription: p.shortDescription.slice(0, 160), legacyData: p })),
    ...skillGroups.map((group, index) => ({ _id: `portfolio-skill-${index + 1}`, _type: "skillCategory", title: group.title, description: group.description, skills: group.skills, projectSlugs: group.projects, order: index, featuredLogos: group.title === "Development Tools" ? ["python", "pytorch", "tensorflow", "scikitlearn", "react", "nextdotjs", "typescript", "fastapi", "php", "mysql", "git", "github"].map((key) => ({ name: ({ python: "Python", pytorch: "PyTorch", tensorflow: "TensorFlow", scikitlearn: "scikit-learn", react: "React", nextdotjs: "Next.js", typescript: "TypeScript", fastapi: "FastAPI", php: "PHP", mysql: "MySQL", git: "Git", github: "GitHub" } as Record<string, string>)[key], logoPath: `/image/logos/${key}.svg` })) : [] })),
    ...experiences.map((item, index) => ({ _id: `portfolio-experience-${index + 1}`, _type: "experience", organization: item.organization, organizationDetail: item.organizationDetail, position: item.role, type: item.role.includes("Intern") ? "Internship" : "Employment", location: item.location, period: item.period, ongoing: /present/i.test(item.period), responsibilities: item.responsibilities, projectLinks: item.projectLinks, order: index })),
    ...researchProjects.map((item, index) => ({ _id: `portfolio-research-${index + 1}`, _type: "research", title: item.title, description: item.description, topics: item.topics, url: item.url, status: item.status, publicationStatus: item.status, order: index })),
    ...certifications.map((item, index) => ({ _id: `portfolio-certification-${index + 1}`, _type: "certification", title: item.title, issuer: item.issuer, issueDate: item.earned, type: item.type, imageUrl: item.image, width: item.width, height: item.height, verificationUrl: item.url, featured: true, order: index })),
    ...education.map((item, index) => ({ _id: `portfolio-education-${index + 1}`, _type: "education", degree: item.degree, institution: item.institution, location: item.location, order: index })),
    { _id: "contact", _type: "contact", email: profile.email, linkedInUrl: profile.linkedInUrl, githubUrl: profile.githubUrl, location: profile.location, availability: "Open to opportunities", heading: "Let's build something meaningful.", description: "Have a thoughtful project, research question, or opportunity in mind? I’d be glad to hear from you.", footerText: "Built with Next.js and TypeScript." },
    { _id: "siteSettings", _type: "siteSettings", siteTitle: "Rijul Raj V | Software Engineer & AI/ML Developer", metaDescription: "M.Sc. Computer Science graduate with expertise in software engineering, applied AI/ML, PyTorch, sensor fusion, and full-stack development, with research experience at NIT Calicut.", canonicalOrigin: "https://personal-portfolio-three-lime-59.vercel.app" },
    { _id: "resume", _type: "resume", label: "Download résumé", publicDownloadEnabled: false },
  ];

  if (dryRun) {
    const counts = docs.reduce<Record<string, number>>((result, doc) => {
      const type = String(doc._type);
      result[type] = (result[type] ?? 0) + 1;
      return result;
    }, {});
    console.info(`Dry run for ${projectId}/${dataset}; no network reads or writes performed.`);
    console.info(JSON.stringify({ counts, totalDocuments: docs.length, projectSlugs: projects.map((project) => project.slug), approvedLogoPaths: (docs.find((doc) => doc._type === "skillCategory" && doc.title === "Development Tools")?.featuredLogos as Array<{ logoPath: string }> | undefined)?.map((logo) => logo.logoPath) ?? [], sourceFiles: ["lib/profile.ts", "lib/projects.ts", "lib/skills.ts", "lib/experience.ts", "lib/research-projects.ts", "lib/certifications.ts", "lib/education.ts"] }, null, 2));
  } else {
    if (!token) throw new Error("Set SANITY_API_WRITE_TOKEN in .env.local before migration. It is read locally and never logged.");
    const client = createClient({ projectId, dataset, apiVersion: "2025-02-19", useCdn: false, token, perspective: "raw" });
    const stamp = new Date().toISOString().replaceAll(":", "-");
    const backupDir = path.join(process.cwd(), ".sanity-backups");
    await mkdir(backupDir, { recursive: true });
    const current = await client.fetch(`*[_type in ["profile", "about", "project", "skillCategory", "experience", "research", "certification", "education", "contact", "siteSettings", "resume"]]`);
    await writeFile(path.join(backupDir, `before-migration-${stamp}.json`), JSON.stringify(current, null, 2), { mode: 0o600 });

    const tx = client.transaction();
    for (const doc of docs) tx.createIfNotExists(doc as never);
    await tx.commit();
    console.info(`Backed up ${current.length} existing documents and seeded ${docs.length} stable-ID documents. Existing IDs were left untouched. Existing approved images remain on the portfolio's public asset paths; no private-reference files were read or uploaded.`);
  }
}

void main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Migration failed.");
  process.exitCode = 1;
});
