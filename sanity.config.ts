'use client';

import { defineConfig } from "sanity";
import { structureTool } from "sanity/structure";
import { schemaTypes } from "./sanity/schemaTypes";
import { sanityDataset, sanityProjectId } from "./sanity/lib/config";

export default defineConfig({
  name: "portfolio",
  title: "Rijul Raj Portfolio",
  projectId: sanityProjectId || "missing-project-id",
  dataset: sanityDataset,
  basePath: "/admin",
  plugins: [structureTool({ structure: (S) => S.list().title("Portfolio content").items([
    S.listItem().title("Dashboard / Content Overview").child(S.documentList().title("All portfolio content").filter('_type in ["profile", "about", "project", "skillCategory", "experience", "research", "certification", "education", "contact", "siteSettings", "resume"]')),
    S.divider(),
    ...[ ["Profile and Hero", "profile", "profile"], ["Contact Information", "contact", "contact"], ["Website Settings and SEO", "siteSettings", "siteSettings"], ["Résumé Management", "resume", "resume"] ].map(([title, type, id]) => S.listItem().title(title!).child(S.document().schemaType(type!).documentId(id!))),
    S.listItem().title("About Me").child(S.document().schemaType("about").documentId("about")),
    S.divider(),
    ...[["Projects", "project"], ["Technical Expertise", "skillCategory"], ["Professional Experience", "experience"], ["Research and Publications", "research"], ["Certifications", "certification"], ["Education", "education"]].map(([title, type]) => S.listItem().title(title!).child(S.documentTypeList(type!).title(title!))),
  ]) })],
  schema: { types: schemaTypes },
});
