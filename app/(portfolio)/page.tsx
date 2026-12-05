import { AboutEducationSection, CertificationSection } from "@/components/profile/professional-sections";
import { ContactCta } from "@/components/home/contact-cta";
import { Hero } from "@/components/home/hero";
import { ExperienceTimeline } from "@/components/profile/experience-timeline";
import { AboutPreview } from "@/components/profile/about-preview";
import { ResearchSection } from "@/components/profile/research-section";
import { SkillsSection } from "@/components/profile/skills-section";
import { FeaturedProjects } from "@/components/projects/featured-projects";
import { getCertifications, getEducation, getExperience, getProjects, getPublicProfile, getResearch, getSkills } from "@/sanity/lib/content";

export default async function Home() {
  const [projects, skills, experiences, researchProjects, certifications, education, profile] = await Promise.all([getProjects(), getSkills(), getExperience(), getResearch(), getCertifications(), getEducation(), getPublicProfile()]);
  return <><Hero content={profile} /><AboutPreview content={profile} /><FeaturedProjects projects={projects.filter((project) => project.featured)} /><SkillsSection groups={skills} /><ExperienceTimeline items={experiences} /><ResearchSection projects={researchProjects} /><CertificationSection items={certifications} /><AboutEducationSection items={education} /><ContactCta content={profile} /></>;
}
