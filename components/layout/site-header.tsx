"use client";

import Link from "next/link";
import Image from "next/image";
import { usePathname } from "next/navigation";
import { useEffect } from "react";
import { ThemeToggle } from "@/components/layout/theme-toggle";
import { MotionToggle } from "@/components/motion/motion-toggle";
import { useAppDispatch, useAppSelector } from "@/hooks/redux";
import { navigationItems } from "@/lib/navigation";
import { profile } from "@/lib/profile";
import { closeMobileNavigation, toggleMobileNavigation } from "@/store/slices/ui-slice";

export function SiteHeader({ resumeAvailable = false }: { resumeAvailable?: boolean }) {
  const pathname = usePathname();
  const dispatch = useAppDispatch();
  const isMobileMenuOpen = useAppSelector((state) => state.ui.mobileNavigationOpen);

  useEffect(() => {
    dispatch(closeMobileNavigation());
  }, [dispatch, pathname]);

  return (
    <header className="site-header">
      <nav className="navigation container" aria-label="Primary navigation">
        <Link className="wordmark" href="/" aria-label="Rijul Raj home">
          <span className="brand-code" aria-hidden="true">&lt;/&gt;</span><span className="brand-name">Rijul Raj V</span>
        </Link>
        <ul id="primary-navigation-links" className={`navigation-links${isMobileMenuOpen ? " is-open" : ""}`}>
          {navigationItems.map(({ href, label }) => (
            <li key={href}>
              <Link
                href={href}
                aria-current={isNavigationItemActive(pathname, href) ? "page" : undefined}
                onClick={() => dispatch(closeMobileNavigation())}
              >
                {label}
              </Link>
            </li>
          ))}
          <li className="navigation-mobile-only"><a href={profile.githubUrl} target="_blank" rel="noreferrer">GitHub ↗</a></li>
          {resumeAvailable ? <li className="navigation-mobile-only"><a href="/resume.pdf" download>Download Résumé ↓</a></li> : null}
        </ul>
        <div className="navigation-actions">
          <a className="header-github" href={profile.githubUrl} target="_blank" rel="noreferrer" aria-label="GitHub profile">
            <ImageGithub />
          </a>
          {resumeAvailable ? <a className="header-resume" href="/resume.pdf" download>Résumé <span aria-hidden="true">↓</span></a> : null}
          <MotionToggle />
          <ThemeToggle />
          <button
            className="mobile-menu-toggle"
            type="button"
            onClick={() => dispatch(toggleMobileNavigation())}
            aria-expanded={isMobileMenuOpen}
            aria-controls="primary-navigation-links"
          >
            <span aria-hidden="true">{isMobileMenuOpen ? "Close" : "Menu"}</span>
            <span className="sr-only">{isMobileMenuOpen ? "Close navigation menu" : "Open navigation menu"}</span>
          </button>
        </div>
      </nav>
    </header>
  );
}

function isNavigationItemActive(pathname: string, href: string): boolean {
  return href === "/" ? pathname === href : pathname === href || pathname.startsWith(`${href}/`);
}

function ImageGithub() {
  return <Image src="/image/logos/github.svg" width={20} height={20} alt="" />;
}
