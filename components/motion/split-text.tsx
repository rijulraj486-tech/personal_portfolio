'use client';

import type { CSSProperties } from 'react';
import { useReveal } from './use-reveal';

export function SplitText({ text }: { text: string }) {
  const { ref, visible } = useReveal<HTMLSpanElement>();
  return <span ref={ref} className="split-text" data-motion-visible={visible ? 'true' : undefined}>
    <span className="sr-only">{text}</span>
    <span className="split-text-visual" aria-hidden="true">{text.split(/(\s+)/).map((word, index) => word.trim() ? <span className="split-text-word" style={{ '--word-index': index } as CSSProperties} key={`${word}-${index}`}>{word}</span> : word)}</span>
  </span>;
}
