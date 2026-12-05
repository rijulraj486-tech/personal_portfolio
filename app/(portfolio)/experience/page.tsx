import type { Metadata } from "next";
import { ExperienceTimeline } from "@/components/profile/experience-timeline";
import { ResearchSection } from "@/components/profile/research-section";
import { getExperience, getResearch } from "@/sanity/lib/content";
export const metadata: Metadata = { title: "Experience", description: "Research and software development experience at NIT Calicut, DSACS at Mahatma Gandhi University, and Riss Technologies.", alternates: { canonical: "/experience" } };
export default async function ExperiencePage() { const [experiences, researchProjects] = await Promise.all([getExperience(), getResearch()]); return <div className="profile-page"><section className="page-intro" aria-labelledby="experience-page-heading"><p className="eyebrow">Experience</p><h1 id="experience-page-heading">Learning through applied work.</h1><p>Professional and research experiences that shape my approach to software development.</p></section><ExperienceTimeline items={experiences} /><ResearchSection projects={researchProjects} /></div>; }
