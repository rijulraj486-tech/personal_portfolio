'use client';

import dynamic from 'next/dynamic';
import Image from 'next/image';
import { useMemo } from 'react';
import type { LogoItem } from '@/components/react-bits/LogoLoop';
import { useReveal } from '@/components/motion/use-reveal';
import { useMotionEnabled, usePrefersReducedMotion } from '@/components/motion/motion-preferences';

const LogoLoop = dynamic(() => import('@/components/react-bits/LogoLoop'), { ssr: false });

const logos: LogoItem[] = [
  { src: '/image/logos/python.svg', alt: 'Python', title: 'Python' },
  { src: '/image/logos/pytorch.svg', alt: 'PyTorch', title: 'PyTorch' },
  { src: '/image/logos/tensorflow.svg', alt: 'TensorFlow', title: 'TensorFlow' },
  { src: '/image/logos/scikitlearn.svg', alt: 'scikit-learn', title: 'scikit-learn' },
  { src: '/image/logos/react.svg', alt: 'React', title: 'React' },
  { src: '/image/logos/nextdotjs.svg', alt: 'Next.js', title: 'Next.js' },
  { src: '/image/logos/typescript.svg', alt: 'TypeScript', title: 'TypeScript' },
  { src: '/image/logos/fastapi.svg', alt: 'FastAPI', title: 'FastAPI' },
  { src: '/image/logos/php.svg', alt: 'PHP', title: 'PHP' },
  { src: '/image/logos/mysql.svg', alt: 'MySQL', title: 'MySQL' },
  { src: '/image/logos/git.svg', alt: 'Git', title: 'Git' },
  { src: '/image/logos/github.svg', alt: 'GitHub', title: 'GitHub' }
];

export function TechnologyLogoStrip({ featuredLogos }: { featuredLogos?: readonly { name: string; src: string }[] }) {
  const activeLogos = useMemo<LogoItem[]>(
    () => featuredLogos?.length ? featuredLogos.map((logo) => ({ src: logo.src, alt: logo.name, title: logo.name })) : logos,
    [featuredLogos]
  );
  const motionEnabled = useMotionEnabled();
  const reducedMotion = usePrefersReducedMotion();
  const { ref, visible } = useReveal<HTMLDivElement>();
  return <div className="technology-strip-wrap">
    <div ref={ref} className="technology-strip-motion">
      <div className="technology-strip-heading"><p className="eyebrow">Selected tools</p></div>
      {visible ? <LogoLoop className="technology-logo-strip" logos={activeLogos} ariaLabel="Selected technologies" speed={motionEnabled && !reducedMotion ? 24 : 0} direction="left" logoHeight={19} gap={30} pauseOnHover intro={false} draggable={false} labels="inline" fadeOut={false} scaleOnHover={false} /> : <ul className="technology-logo-static" aria-label="Selected technologies">{activeLogos.map((logo) => 'src' in logo ? <li key={logo.title}><Image src={logo.src} alt="" aria-hidden="true" width={18} height={18} unoptimized /><span>{logo.title}</span></li> : null)}</ul>}
    </div>
  </div>;
}
