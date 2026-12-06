import type { Metadata } from "next";
import Link from "next/link";
import { AboutHero } from "@/components/about/about-hero";
import { AboutEducationSection, CertificationSection } from "@/components/profile/professional-sections";
import { SkillsSection } from "@/components/profile/skills-section";
import { getCertifications, getEducation, getPublicProfile, getSkills } from "@/sanity/lib/content";

export const metadata: Metadata = {
  title: "About",
  description: "Academic background, software engineering experience, applied AI research, technical interests, education, and professional certifications.",
  alternates: { canonical: "/about" },
  openGraph: { title: "About | Rijul Raj V", description: "Academic background, engineering experience, technical interests, education, and certifications." },
};

const verifiedNarrative = "After undergraduate and postgraduate study in Computer Science, I have applied that foundation across research and software development. As a Research Intern at NIT Calicut, I worked on sensor fusion, vehicle localization, and radar tracking. At DSACS at Mahatma Gandhi University, I have contributed to institutional applications; at Riss Technologies, I developed PHP web modules. These roles span state estimation, database-driven applications, and web systems.";

export default async function AboutPage() {
  const [skills, certifications, education, profile] = await Promise.all([getSkills(), getCertifications(), getEducation(), getPublicProfile()]);
  const interests = profile.interests.length ? profile.interests : profile.domains;

  return <>
    <AboutHero content={profile.aboutBanner} />
    <div className="profile-page about-page-content" id="about-details" tabIndex={-1}>
      <section className="about-narrative-section" aria-labelledby="about-details-heading">
        <p className="eyebrow">Professional and academic journey</p>
        <h2 id="about-details-heading">From computer science foundations to applied research and software.</h2>
        <p>{profile.professionalNarrative || verifiedNarrative}</p>
        {profile.additionalContent ? <p>{profile.additionalContent}</p> : null}
      </section>

      {interests.length ? <section className="about-interests-section" aria-labelledby="about-interests-heading">
        <div>
          <p className="eyebrow">Engineering approach</p>
          <h2 id="about-interests-heading">Technical interests</h2>
          {profile.aboutIntroduction ? <p>{profile.aboutIntroduction}</p> : null}
        </div>
        <ul className="about-interest-list">{interests.map((interest) => <li key={interest}>{interest}</li>)}</ul>
      </section> : null}

      <SkillsSection groups={skills} />
      <AboutEducationSection items={education} />
      <CertificationSection items={certifications} />

      <section className="about-links-section" aria-labelledby="about-links-heading">
        <div>
          <p className="eyebrow">Continue the conversation</p>
          <h2 id="about-links-heading">Connect or explore the work.</h2>
        </div>
        <div className="about-links-actions">
          {profile.linkedInUrl ? <a className="button button-secondary" href={profile.linkedInUrl} target="_blank" rel="noreferrer">LinkedIn <span aria-hidden="true">↗</span></a> : null}
          {profile.githubUrl ? <a className="button button-secondary" href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub <span aria-hidden="true">↗</span></a> : null}
          {profile.resumeUrl ? <a className="button button-secondary" href="/resume.pdf" download>Download résumé <span aria-hidden="true">↓</span></a> : null}
          <Link className="button button-primary" href="/contact">Contact me <span aria-hidden="true">→</span></Link>
        </div>
      </section>
    </div>
  </>;
}
