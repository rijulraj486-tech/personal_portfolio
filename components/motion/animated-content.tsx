'use client';

import type { CSSProperties, HTMLAttributes, ReactNode } from 'react';
import { useReveal } from './use-reveal';

type AnimatedContentProps = {
  as?: 'div' | 'section' | 'article' | 'li' | 'header';
  children: ReactNode;
  className?: string;
  delay?: number;
} & Omit<HTMLAttributes<HTMLElement>, 'children' | 'className' | 'style'>;

export function AnimatedContent({ as: Tag = 'div', children, className = '', delay = 0, ...props }: AnimatedContentProps) {
  const { ref, visible } = useReveal<HTMLElement>();
  return <Tag ref={ref} className={`motion-reveal${className ? ` ${className}` : ''}`} data-motion-visible={visible ? 'true' : undefined} style={{ '--motion-delay': `${delay}ms` } as CSSProperties} {...props}>{children}</Tag>;
}
