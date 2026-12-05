import { SplitText } from '@/components/motion/split-text';

type SectionHeadingProps = Readonly<{ id: string; eyebrow: string; title: string; description?: string; action?: React.ReactNode }>;
export function SectionHeading({ id, eyebrow, title, description, action }: SectionHeadingProps) { return <div className="section-heading"><p className="eyebrow">{eyebrow}</p><h2 id={id}><SplitText text={title} /></h2>{description ? <p>{description}</p> : null}{action ? <div className="section-heading-action">{action}</div> : null}</div>; }
