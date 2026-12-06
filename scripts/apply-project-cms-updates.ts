import { mkdir, readFile, writeFile } from "node:fs/promises";
import path from "node:path";
import { createClient } from "next-sanity";

type ProposalEntry = {
  _type: "project" | "research" | "education";
  _id: string;
  slug?: string;
  relatedProjectSlug?: string;
  degree?: string;
  current?: Record<string, unknown>;
  proposed?: Record<string, unknown>;
  changedFields?: string[];
  unsetPaths?: string[];
};
type Proposal = { dataset: string; projectPatches: ProposalEntry[]; researchPatches: ProposalEntry[]; educationPatches?: ProposalEntry[]; missingDocuments: string[]; duplicateMatches: string[] };
type Document = { _id: string; _rev: string; _type: string; [key: string]: unknown };
type BackupEntry = { _id: string; _type: "project" | "research" | "education"; changedPaths: string[]; before: Record<string, { exists: boolean; value?: unknown }>; after: Record<string, { exists: boolean; value?: unknown }> };

function parsePath(pathName: string) { return pathName.split("."); }
function readPath(record: Record<string, unknown>, pathName: string) {
  let value: unknown = record;
  for (const segment of parsePath(pathName)) {
    if (!value || typeof value !== "object" || !Object.hasOwn(value, segment)) return { exists: false };
    value = (value as Record<string, unknown>)[segment];
  }
  return { exists: true, value };
}
function assertEqual(label: string, actual: unknown, expected: unknown) {
  if (JSON.stringify(actual) !== JSON.stringify(expected)) throw new Error(`Stale content proposal at ${label}; re-run the read-only comparison and review the new proposal.`);
}
async function main() {
  const args = process.argv.slice(2);
  const rollbackIndex = args.indexOf("--rollback");
  const apply = args.includes("--apply");
  if (rollbackIndex >= 0 && apply) throw new Error("Choose either --apply or --rollback.");
  if (rollbackIndex < 0 && !apply) throw new Error("This utility is inert by default. Use --apply only after reviewing the proposal and receiving authorization, or --rollback <backup.json> to restore its changed paths.");

  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID;
  const dataset = process.env.NEXT_PUBLIC_SANITY_DATASET ?? "production";
  const token = process.env.SANITY_API_WRITE_TOKEN;
  if (!projectId || !/^[a-z0-9]+$/.test(projectId)) throw new Error("Set a valid NEXT_PUBLIC_SANITY_PROJECT_ID.");
  if (!token) throw new Error("Set SANITY_API_WRITE_TOKEN locally before an authorized CMS write or rollback.");
  const client = createClient({ projectId, dataset, apiVersion: "2025-02-19", useCdn: false, token, perspective: "published" });
  const activeDataset = `${projectId}/${dataset}`;

  if (rollbackIndex >= 0) {
    const backupPath = args[rollbackIndex + 1];
    if (!backupPath) throw new Error("Pass the exact backup JSON path after --rollback.");
    const backup = JSON.parse(await readFile(backupPath, "utf8")) as { dataset: string; entries: BackupEntry[] };
    if (backup.dataset !== activeDataset) throw new Error("Backup dataset does not match the configured Sanity dataset.");
    const current = await client.fetch<Document[]>(`*[_id in $ids]{...}`, { ids: backup.entries.map((entry) => entry._id) });
    const byId = new Map(current.map((doc) => [doc._id, doc]));
    const tx = client.transaction();
    for (const entry of backup.entries) {
      const document = byId.get(entry._id);
      if (!document) throw new Error(`Rollback target ${entry._id} is missing; no rollback was committed.`);
      const set: Record<string, unknown> = {};
      const unset: string[] = [];
      for (const field of entry.changedPaths) {
        const expectedAfter = entry.after[field];
        assertEqual(`${entry._id}.${field} (rollback guard)`, readPath(document, field), expectedAfter);
        const previous = entry.before[field];
        if (previous.exists) set[field] = previous.value;
        else unset.push(field);
      }
      tx.patch(entry._id, (patch) => patch.ifRevisionId(document._rev).set(set).unset(unset));
    }
    await tx.commit();
    console.info(`Restored ${backup.entries.length} document(s) from the selected backup. Unrelated fields were preserved.`);
    return;
  }

  if (!args.includes("--confirm-proposed-content")) throw new Error("After review and authorization, pass both --apply and --confirm-proposed-content. This confirms the exact generated proposal, not a general migration.");
  const proposalPath = path.join(process.cwd(), "private-reference", "project-content-evidence", "cms-update-proposal.json");
  const proposal = JSON.parse(await readFile(proposalPath, "utf8")) as Proposal;
  if (proposal.dataset !== activeDataset) throw new Error("Proposal dataset does not match the configured Sanity dataset; regenerate it before applying.");
  if (proposal.missingDocuments.length || proposal.duplicateMatches.length) throw new Error("Proposal has missing or duplicate document matches; no CMS write was attempted.");
  const entries = [...proposal.projectPatches, ...proposal.researchPatches, ...(proposal.educationPatches ?? [])];
  const documents = await client.fetch<Document[]>(`*[_id in $ids]{...}`, { ids: entries.map((entry) => entry._id) });
  const byId = new Map(documents.map((doc) => [doc._id, doc]));
  const identities = await client.fetch<Array<{ _type: string; _id: string; slug?: string; degree?: string; relatedProjectSlug?: string; url?: string }>>(`*[_type in ["project", "research", "education"]]{_type, _id, "slug": slug.current, degree, relatedProjectSlug, url}`);
  const patches: Array<{ entry: ProposalEntry; document: Document; set: Record<string, unknown>; unset: string[]; backup: BackupEntry }> = [];

  for (const entry of entries) {
    const document = byId.get(entry._id);
    if (!document || document._type !== entry._type) throw new Error(`Published target ${entry._id} is missing or has changed type; no CMS write was attempted.`);
    const matchCount = entry._type === "project"
      ? identities.filter((row) => row._type === "project" && row.slug === entry.slug).length
      : entry._type === "research"
        ? identities.filter((row) => row._type === "research" && (row.relatedProjectSlug === entry.relatedProjectSlug || row.url?.split("/").filter(Boolean).at(-1) === entry.relatedProjectSlug)).length
        : identities.filter((row) => row._type === "education" && row.degree === entry.degree).length;
    const matchName = entry.slug ?? entry.relatedProjectSlug ?? entry.degree;
    if (matchCount !== 1) throw new Error(`Expected one published ${entry._type} match for ${matchName}; found ${matchCount}. No CMS write was attempted.`);
    const changedPaths = [...(entry.changedFields ?? []), ...(entry.unsetPaths ?? [])];
    const set: Record<string, unknown> = {};
    for (const field of entry.changedFields ?? []) {
      const current = readPath(document, field);
      const hasReviewedValue = entry.current !== undefined && Object.hasOwn(entry.current, field);
      const reviewedCurrent = entry.current?.[field];
      assertEqual(`${entry._id}.${field} (proposal freshness)`, current, hasReviewedValue ? { exists: true, value: reviewedCurrent } : { exists: false });
      if (entry.proposed && Object.hasOwn(entry.proposed, field)) set[field] = entry.proposed[field];
    }
    for (const field of entry.unsetPaths ?? []) {
      const hasReviewedValue = entry.current !== undefined && Object.hasOwn(entry.current, field);
      const reviewedCurrent = entry.current?.[field];
      assertEqual(`${entry._id}.${field} (reviewed removal)`, readPath(document, field), hasReviewedValue ? { exists: true, value: reviewedCurrent } : { exists: false });
    }
    const before = Object.fromEntries(changedPaths.map((field) => [field, readPath(document, field)]));
    const after = Object.fromEntries(changedPaths.map((field) => [field, entry.unsetPaths?.includes(field) ? { exists: false } : { exists: true, value: set[field] }]));
    patches.push({ entry, document, set, unset: entry.unsetPaths ?? [], backup: { _id: entry._id, _type: entry._type, changedPaths, before, after } });
  }

  const rawClient = client.withConfig({ perspective: "raw" });
  const drafts = await rawClient.fetch<Document[]>(`*[_id in $ids]{_id}`, { ids: entries.map((entry) => `drafts.${entry._id}`) });
  if (drafts.length) throw new Error(`Draft versions exist for ${drafts.map((draft) => draft._id.replace(/^drafts\./, "")).join(", ")}; review them separately. No CMS write was attempted.`);

  const stamp = new Date().toISOString().replaceAll(":", "-");
  const backupDir = path.join(process.cwd(), ".sanity-backups");
  await mkdir(backupDir, { recursive: true, mode: 0o700 });
  const backupPath = path.join(backupDir, `portfolio-content-before-${stamp}.json`);
  await writeFile(backupPath, JSON.stringify({ dataset: activeDataset, createdAt: new Date().toISOString(), documents, entries: patches.map((patch) => patch.backup) }, null, 2), { mode: 0o600 });
  const tx = client.transaction();
  for (const patch of patches) tx.patch(patch.entry._id, (builder) => builder.ifRevisionId(patch.document._rev).set(patch.set).unset(patch.unset));
  await tx.commit();
  console.info(`Updated ${patches.length} existing document(s) after a complete backup. Backup: ${backupPath}`);
}

void main().catch((error: unknown) => {
  console.error(error instanceof Error ? error.message : "CMS update workflow failed.");
  process.exitCode = 1;
});
