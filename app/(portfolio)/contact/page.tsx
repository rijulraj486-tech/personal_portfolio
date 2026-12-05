import type { Metadata } from "next";
import { ContactForm } from "@/components/contact/contact-form";
import { getPublicProfile } from "@/sanity/lib/content";

export const metadata: Metadata = {
  title: "Contact",
  description: "Contact Rijul Raj about software development projects, opportunities, or research collaborations.",
  alternates: { canonical: "/contact" },
};

export default async function ContactPage() {
  const profile = await getPublicProfile();
  const contactLinks = [
    profile.email ? { label: "Email", href: `mailto:${profile.email}` } : null,
    profile.linkedInUrl ? { label: "LinkedIn", href: profile.linkedInUrl } : null,
    profile.githubUrl ? { label: "GitHub", href: profile.githubUrl } : null,
  ].filter((link): link is { label: string; href: string } => Boolean(link));

  return <div className="contact-page"><section className="contact-intro" aria-labelledby="contact-heading"><p className="eyebrow">Get in touch · {profile.location}</p><h1 id="contact-heading">{profile.contactHeading}</h1><p>{profile.contactDescription}</p></section><div className="contact-layout"><section className="contact-form-panel" aria-labelledby="contact-form-heading"><h2 id="contact-form-heading">Send a message</h2><p>Share a little context and I&apos;ll get back to you as soon as I can.</p><ContactForm /></section>{contactLinks.length > 0 ? <aside className="contact-links" aria-labelledby="contact-links-heading"><h2 id="contact-links-heading">Elsewhere</h2><ul>{contactLinks.map((link) => <li key={link.label}><a href={link.href} target={link.label === "Email" ? undefined : "_blank"} rel={link.label === "Email" ? undefined : "noreferrer"}>{link.label}<span aria-hidden="true">{link.label === "Email" ? " →" : " ↗"}</span></a></li>)}</ul>{profile.resumeUrl ? <a className="button button-primary" href="/resume.pdf" download>Download Résumé <span aria-hidden="true">↓</span></a> : null}</aside> : null}</div></div>;
}
