import Link from "next/link";
import type { Certification } from "@/lib/certifications";

export function CertificationLinkPreview({ items }: { items: readonly Certification[] }) {
  if (!items.length) return null;

  const issuers = Array.from(new Set(items.map((item) => item.issuer).filter(Boolean)));

  return <aside className="home-certification-link-preview" aria-labelledby="home-certifications-heading">
    <div className="home-certification-link-copy">
      <p className="eyebrow">Professional certifications</p>
      <h2 id="home-certifications-heading">{items.length} credentials across AI, software, and design.</h2>
      <p className="home-certification-issuers">Issued by {issuers.join(", ")}.</p>
    </div>
    <Link className="button button-secondary" href="/about#certifications">View certificates <span aria-hidden="true">→</span></Link>
  </aside>;
}
