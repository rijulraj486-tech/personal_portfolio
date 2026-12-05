import type { Metadata } from "next";
import { AboutEducationSection, CertificationSection } from "@/components/profile/professional-sections";
import { ExperienceTimeline } from "@/components/profile/experience-timeline";
import { ResearchSection } from "@/components/profile/research-section";
import { SkillsSection } from "@/components/profile/skills-section";
import { getCertifications, getEducation, getExperience, getPublicProfile, getResearch, getSkills } from "@/sanity/lib/content";

export const metadata: Metadata = { title: "About", description: "M.Sc. Computer Science graduate with research experience at NIT Calicut and work across software engineering, applied AI, and full-stack development.", alternates: { canonical: "/about" } };

export default async function AboutPage() {
  const [skills, experiences, researchProjects, certifications, education, profile] = await Promise.all([getSkills(), getExperience(), getResearch(), getCertifications(), getEducation(), getPublicProfile()]);
  return <div className="profile-page"><section className="page-intro about-page-intro" aria-labelledby="about-heading"><p className="eyebrow">About {profile.name}</p><h1 id="about-heading">{profile.aboutTitle}</h1><p>{profile.aboutBiography}</p>{profile.additionalContent ? <p>{profile.additionalContent}</p> : null}</section><SkillsSection groups={skills} /><ExperienceTimeline items={experiences} /><ResearchSection projects={researchProjects} /><CertificationSection items={certifications} /><AboutEducationSection items={education} /></div>;
}
