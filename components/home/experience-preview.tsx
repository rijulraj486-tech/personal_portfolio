import Link from "next/link";
import type { Experience } from "@/types/experience";

function experienceSummary(item: Experience) {
  if (item.summary?.trim()) return item.summary;
  if (item.organization.includes("National Institute of Technology Calicut")) return "Applied research across sensor fusion, vehicle localization, and radar tracking.";
  if (item.organization.includes("Digital Solutions and Consultancy Services")) return "Institutional application and university website development in a two-member team.";
  if (item.organization.includes("Riss Technologies")) return "PHP web module development and frontend–backend integration.";
  return item.organizationDetail || "Professional contribution details are available on the Experience page.";
}

export function ExperiencePreview({ items }: { items: readonly Experience[] }) {
  if (!items.length) return null;

  return <section className="home-section home-experience-preview" aria-labelledby="experience-heading">
    <div className="container">
      <div className="home-section-heading">
        <p className="eyebrow">Professional experience</p>
        <h2 id="experience-heading">Applied work across research and software.</h2>
        <p>A concise view of research, institutional development, and industry experience.</p>
      </div>
      <div className="experience-preview-grid">
        {items.map((item) => <article className="experience-preview-card" key={`${item.organization}-${item.role}`}>
          <p className="experience-period">{item.period}</p>
          <h3>{item.role}</h3>
          <p className="experience-organization">{item.organization}</p>
          <p className="muted-text">{experienceSummary(item)}</p>
        </article>)}
      </div>
      <Link className="text-link" href="/experience">View professional experience <span aria-hidden="true">→</span></Link>
    </div>
  </section>;
}
