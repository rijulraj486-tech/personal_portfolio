import Image from "next/image";
import type { Certification } from "@/lib/certifications";
import { CertificateLightbox } from "@/components/profile/certificate-lightbox";
import { AnimatedContent } from "@/components/motion/animated-content";

type CertificationGalleryProps = Readonly<{ items: readonly Certification[] }>;

export function CertificationGallery({ items }: CertificationGalleryProps) {
  return <>
    <div className="certification-grid">
      {items.map((item, index) => <AnimatedContent as="article" className="credential-card" delay={index * 45} key={item.title}>
        <button
          className="credential-image-button"
          type="button"
          data-certificate-index={index}
          aria-label={`View certificate: ${item.title}`}
        >
          <Image
            src={item.image}
            alt={`Original certificate for ${item.title}, issued by ${item.issuer}`}
            width={item.width}
            height={item.height}
            sizes="(max-width: 700px) 88vw, (max-width: 1050px) 44vw, 28vw"
            loading="lazy"
          />
          <span aria-hidden="true">View certificate</span>
        </button>
        <div className="credential-copy">
          <p className="credential-issuer">{item.issuer}</p>
          <h3>{item.title}</h3>
          <p className="credential-meta">{item.type} <span aria-hidden="true">·</span> {item.earned}</p>
          <div className="credential-actions">
            <button type="button" data-certificate-index={index}>View Certificate <span aria-hidden="true">↗</span></button>
            {item.url ? <a href={item.url} target="_blank" rel="noreferrer">Verify Credential <span aria-hidden="true">↗</span></a> : null}
          </div>
        </div>
      </AnimatedContent>)}
    </div>
    <CertificateLightbox items={items} />
  </>;
}
