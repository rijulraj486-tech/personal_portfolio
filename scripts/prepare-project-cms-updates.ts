import { mkdir, writeFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "next-sanity";
import { projects } from "../lib/projects";
import { researchProjects } from "../lib/research-projects";
import { education } from "../lib/education";

const projectSlugs = ["cmsf-net", "mamba-radar-tracking", "university-library", "academic-wordpress-website", "online-class-monitoring", "paddy-disease-detection"];
const researchFields = ["title", "authors", "organization", "venue", "date", "abstract", "methodology", "evaluationContext", "metrics", "limitations", "figures", "relatedProjectSlug", "description", "topics", "url", "status"] as const;
const educationFields = ["specialization", "university", "startDate", "completionDate", "academicStatus", "location", "description"] as const;

type CurrentDoc = { _id: string; _type: "project" | "research" | "education"; title?: string; degree?: string; slug?: string; legacyData?: { caseStudyImages?: unknown }; imageUrl?: string; coverUrl?: string; [key: string]: unknown };
function readPath(record: Record<string, unknown>, pathName: string): { exists: boolean; value?: unknown } {
  let value: unknown = record;
  for (const part of pathName.split(".")) {
    if (!value || typeof value !== "object" || !Object.hasOwn(value, part)) return { exists: false };
    value = (value as Record<string, unknown>)[part];
  }
  return { exists: true, value };
}
function selectedCurrent(record: CurrentDoc, fields: readonly string[]) {
  return Object.fromEntries(fields.flatMap((field) => {
    const result = readPath(record, field);
    return result.exists ? [[field, result.value]] : [];
  }));
}
function selectedCurrentPaths(record: CurrentDoc, fields: readonly string[]) {
  return Object.fromEntries(fields.flatMap((field) => {
    const result = readPath(record, field);
    return result.exists ? [[field, result.value]] : [];
  }));
}

async function main() {
  if (!process.argv.includes("--dry-run")) throw new Error("Use --dry-run to compare published CMS records and write only the local private proposal file.");
  if (process.argv.includes("--apply") || process.argv.includes("--rollback")) throw new Error("This utility is read-only; use the separate gated apply/rollback utility only after authorization.");
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
  if (!projectId || !/^[a-z0-9]+$/.test(projectId)) throw new Error("Set a valid NEXT_PUBLIC_SANITY_PROJECT_ID for the read-only proposal comparison.");
  const client = createClient({ projectId, dataset, apiVersion: "2025-02-19", useCdn: false, perspective: "published" });
  const slugs = projectSlugs;
  const currentProjects = await client.fetch<CurrentDoc[]>(`*[_type == "project" && slug.current in $slugs]{..., "slug": slug.current, "coverUrl": coalesce(coverImage.asset->url, imageUrl)}`, { slugs });
  const researchRows = await client.fetch<CurrentDoc[]>(`*[_type == "research"]{...}`);
  const educationRows = await client.fetch<CurrentDoc[]>(`*[_type == "education"]{...}`);
  const missing: string[] = [];
  const duplicateMatches: string[] = [];
  const projectPatches = projectSlugs.map((slug) => {
    const matches = currentProjects.filter((doc) => doc.slug === slug);
    if (matches.length > 1) duplicateMatches.push(`project:${slug}:${matches.map((doc) => doc._id).join(",")}`);
    const current = matches[0];
    if (!current) missing.push(`project:${slug}`);
    const proposal = projects.find((project) => project.slug === slug);
    if (!proposal) return null;
    const proposedValues: Record<string, unknown> = {};
    const add = (field: string, value: unknown) => { if (value !== undefined) proposedValues[field] = value; };
    add("title", proposal.title); add("shortTitle", proposal.shortTitle); add("shortDescription", proposal.shortDescription); add("description", proposal.description); add("implementation", proposal.implementation);
    add("status", proposal.status); add("period", proposal.date); add("organization", proposal.context); add("role", proposal.role); add("featured", proposal.featured);
    add("imageUrl", proposal.image); add("imageAlt", proposal.imageAlt); add("imageCaption", proposal.imageCaption); add("coverFit", proposal.coverFit ?? "cover"); add("coverPosition", proposal.coverPosition); add("highlights", proposal.highlights);
    add("gallery", proposal.caseStudyImages?.map((figure) => ({ imageUrl: figure.src, altText: figure.alt, caption: figure.caption, fit: "contain" })) ?? []);
    add("architectureImage", proposal.architectureImage ? { imageUrl: proposal.architectureImage.src, alt: proposal.architectureImage.alt, caption: proposal.architectureImage.caption } : undefined);
    add("architecture", proposal.architecture ?? []);
    add("technologies", proposal.technologies); add("contributions", proposal.contribution); add("results", proposal.metrics); add("categories", proposal.categories);
    add("liveUrl", proposal.liveUrl); add("seoTitle", proposal.seoTitle ?? proposal.title.slice(0, 60)); add("seoDescription", proposal.seoDescription ?? proposal.shortDescription.slice(0, 160));
    add("limitations", proposal.limitations);
    add("legacyData.context", proposal.context); add("legacyData.role", proposal.role); add("legacyData.date", proposal.date); add("legacyData.status", proposal.status); add("legacyData.supervisor", proposal.supervisor);
    add("legacyData.cardHighlight", proposal.cardHighlight); add("legacyData.image", proposal.image); add("legacyData.imageWidth", proposal.imageWidth); add("legacyData.imageHeight", proposal.imageHeight);
    add("legacyData.imageAlt", proposal.imageAlt); add("legacyData.imageCaption", proposal.imageCaption); add("legacyData.architectureImage", proposal.architectureImage);
    add("legacyData.caseStudyImages", proposal.caseStudyImages); add("legacyData.contribution", proposal.contribution); add("legacyData.results", proposal.results);
    add("legacyData.resultCaption", proposal.resultCaption); add("legacyData.metrics", proposal.metrics); add("legacyData.architecture", proposal.architecture);
    const currentValues = current ? selectedCurrentPaths(current, [...Object.keys(proposedValues), "coverImage"]) : undefined;
    const changedFields = currentValues ? Object.keys(proposedValues).filter((field) => JSON.stringify(currentValues[field]) !== JSON.stringify(proposedValues[field])) : Object.keys(proposedValues);
    const hasSanityCoverAsset = Boolean(current?.coverImage && typeof current.coverImage === "object" && (current.coverImage as { asset?: { _ref?: string } }).asset?._ref);
    const unsetPaths = proposal.image?.startsWith("/image/projects/") && hasSanityCoverAsset ? ["coverImage"] : [];
    return { _type: "project", slug, _id: current?._id ?? `portfolio-project-${slug} (expected migration ID; verify before any write)`, currentTitle: current?.title, current: currentValues, proposed: proposedValues, changedFields, unsetPaths, imageAssetReview: proposal.image?.startsWith("/image/projects/") ? "Local public asset path; no Sanity upload proposed." : "Existing public asset path; no asset upload proposed.", assetActionForReview: unsetPaths.length ? "Proposed to unset the existing coverImage reference after backup so imageUrl can take effect; review this replacement." : "No cover asset action proposed." };
  }).filter(Boolean);
  const proposedResearch = researchProjects.map((proposal) => {
    const slug = proposal.relatedProjectSlug;
    const matches = researchRows.filter((doc) => doc.relatedProjectSlug === slug || doc.url?.toString().split("/").filter(Boolean).at(-1) === slug);
    if (matches.length > 1) duplicateMatches.push(`research:${slug}:${matches.map((doc) => doc._id).join(",")}`);
    const current = matches[0];
    if (!current) missing.push(`research:${slug}`);
    const sourceProject = projects.find((project) => project.slug === slug);
    const figures = sourceProject?.caseStudyImages?.map((figure) => ({ imageUrl: figure.src, altText: figure.alt, caption: figure.caption })) ?? [];
    const proposed = Object.fromEntries(researchFields.map((field) => [field, field === "figures" ? figures : proposal[field as keyof typeof proposal]]).filter(([, value]) => value !== undefined));
    const currentValues = current ? selectedCurrent(current, researchFields) : undefined;
    const changedFields = currentValues ? Object.keys(proposed).filter((field) => JSON.stringify(currentValues[field]) !== JSON.stringify(proposed[field])) : Object.keys(proposed);
    return { _type: "research", relatedProjectSlug: slug, _id: current?._id ?? "unmatched; verify manually", currentTitle: current?.title, current: currentValues, proposed, changedFields };
  });
  const proposedEducation = education.map((proposal, index) => {
    const matches = educationRows.filter((doc) => doc.degree === proposal.degree);
    if (matches.length > 1) duplicateMatches.push(`education:${proposal.degree}:${matches.map((doc) => doc._id).join(",")}`);
    const current = matches[0];
    if (!current) missing.push(`education:${proposal.degree}`);
    const proposed = Object.fromEntries(educationFields.map((field) => [field, proposal[field as keyof typeof proposal]]).filter(([, value]) => value !== undefined));
    const currentValues = current ? selectedCurrent(current, educationFields) : undefined;
    const changedFields = currentValues ? Object.keys(proposed).filter((field) => JSON.stringify(currentValues[field]) !== JSON.stringify(proposed[field])) : Object.keys(proposed);
    return { _type: "education", degree: proposal.degree, _id: current?._id ?? `portfolio-education-${index + 1} (expected migration ID; verify before any write)`, current: currentValues, proposed, changedFields };
  });
  const report = {
    generatedAt: new Date().toISOString(),
    dataset: `${projectId}/${dataset}`,
    mode: "READ-ONLY comparison; no Sanity writes, asset uploads, or publication operations performed.",
    projectPatches,
    researchPatches: proposedResearch,
    educationPatches: proposedEducation,
    missingDocuments: missing,
    duplicateMatches,
    updateSafety: ["Use the listed existing document IDs only after manual confirmation.", "Patch only changed approved fields; preserve unrelated current fields.", "Back up complete affected documents with restrictive permissions before an authorized write.", "Review selected public assets separately; assets remain local public paths and are not uploaded by this proposal.", "Rollback by restoring the backed-up values only for the changed paths."],
  };
  const outputDir = path.join(process.cwd(), "private-reference", "project-content-evidence");
  await mkdir(outputDir, { recursive: true, mode: 0o700 });
  const outputPath = path.join(outputDir, "cms-update-proposal.json");
  await writeFile(outputPath, JSON.stringify(report, null, 2), { mode: 0o600 });
  console.info(`Read-only proposal saved: ${path.relative(process.cwd(), outputPath)}`);
  console.info(JSON.stringify({ projectDocuments: currentProjects.length, researchDocuments: researchRows.length, educationDocuments: educationRows.length, missingDocuments: missing, duplicateMatches, writesPerformed: 0 }, null, 2));
}

void main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "Could not prepare the Sanity update proposal.");
  process.exitCode = 1;
});
