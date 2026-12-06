import { ContactCta } from "@/components/home/contact-cta";
import { Hero } from "@/components/home/hero";
import { AboutPreview } from "@/components/profile/about-preview";
import { ExperiencePreview } from "@/components/home/experience-preview";
import { CertificationLinkPreview } from "@/components/home/certification-link-preview";
import { ResearchPreview } from "@/components/home/research-preview";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { SkillsSection } from "@/components/profile/skills-section";
import { AboutEducationSection } from "@/components/profile/professional-sections";
import { getCertifications, getEducation, getExperience, getProjects, getPublicProfile, getResearch, getSkills } from "@/sanity/lib/content";

export default async function Home() {
  const [projects, skills, experiences, researchProjects, education, certifications, profile] = await Promise.all([getProjects(), getSkills(), getExperience(), getResearch(), getEducation(), getCertifications(), getPublicProfile()]);
  return <><Hero content={profile} /><AboutPreview content={profile} /><FeaturedProjects projects={projects.filter((project) => project.featured)} /><ResearchPreview projects={researchProjects} projectRecords={projects} /><SkillsSection groups={skills} /><ExperiencePreview items={experiences} /><AboutEducationSection items={education} /><CertificationLinkPreview items={certifications} /><ContactCta content={profile} /></>;
}
