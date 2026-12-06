import Link from "next/link";
import type { Certification } from "@/lib/certifications";
import { AnimatedContent } from "@/components/motion/animated-content";

export function CertificationLinkPreview({ items }: { items: readonly Certification[] }) {
  const issuers = Array.from(new Set(items.map((item) => item.issuer).filter(Boolean)));

  return <AnimatedContent as="section" delay={0} className="home-certification-link-preview" aria-labelledby="home-certifications-heading">
    <div className="home-certification-link-copy">
      <p className="eyebrow">Professional certifications</p>
      <h2 id="home-certifications-heading">{items.length} professional certifications</h2>
      <p className="home-certification-issuers">Credentials spanning AI, software engineering, and design{issuers.length ? ` · Issued by ${issuers.join(", ")}` : ""}.</p>
    </div>
    <Link className="button button-secondary" href="/about#certifications">View Certifications <span aria-hidden="true">→</span></Link>
  </AnimatedContent>;
}
