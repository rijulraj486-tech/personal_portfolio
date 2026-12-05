import { certifications as defaultCertifications } from "@/lib/certifications";
import { education as defaultEducation } from "@/lib/education";
import type { Certification } from "@/lib/certifications";
import type { Education } from "@/types/education";
import { CertificationGallery } from "@/components/profile/certification-gallery";
import { SplitText } from "@/components/motion/split-text";
import { AnimatedContent } from "@/components/motion/animated-content";

export function CertificationSection({ items = defaultCertifications }: { items?: readonly Certification[] }) {
  return <section className="home-section home-section-wide certification-section" id="certifications" aria-labelledby="certifications-heading"><div className="container"><div className="home-section-heading"><p className="eyebrow">06 / Credentials</p><div><h2 id="certifications-heading"><SplitText text="Professional certifications" /></h2><p className="certification-description">Continuous learning and professional development across artificial intelligence, software engineering, and design.</p></div></div><CertificationGallery items={items} /></div></section>;
}

export function AboutEducationSection({ items = defaultEducation }: { items?: readonly Education[] }) {
  return <section className="home-section home-section-wide about-education" id="education" aria-labelledby="about-heading"><div className="container"><div className="home-section-heading"><p className="eyebrow">07 / Education</p><h2 id="about-heading"><SplitText text="Academic background" /></h2></div><div className="education-list">{items.map((item, index) => <AnimatedContent as="article" className="education-item" delay={index * 50} key={item.degree}><span className="education-index">0{index + 1}</span><div><h3>{item.degree}</h3><p>{item.institution}</p><p className="muted-text">{item.location}</p></div></AnimatedContent>)}</div></div></section>;
}
