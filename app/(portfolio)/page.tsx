import { ContactCta } from "@/components/home/contact-cta";
import { Hero } from "@/components/home/hero";
import { AboutPreview } from "@/components/profile/about-preview";
import { ExperiencePreview } from "@/components/home/experience-preview";
import { ResearchPreview } from "@/components/home/research-preview";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { SkillsSection } from "@/components/profile/skills-section";
import { AboutEducationSection } from "@/components/profile/professional-sections";
import { getEducation, getExperience, getProjects, getPublicProfile, getResearch, getSkills } from "@/sanity/lib/content";

export default async function Home() {
  const [projects, skills, experiences, researchProjects, education, profile] = await Promise.all([getProjects(), getSkills(), getExperience(), getResearch(), getEducation(), getPublicProfile()]);
  return <><Hero content={profile} /><AboutPreview content={profile} /><FeaturedProjects projects={projects.filter((project) => project.featured)} /><ResearchPreview projects={researchProjects} projectRecords={projects} /><SkillsSection groups={skills} /><ExperiencePreview items={experiences} /><AboutEducationSection items={education} /><ContactCta content={profile} /></>;
}
