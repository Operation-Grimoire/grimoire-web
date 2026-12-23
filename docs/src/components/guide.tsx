import type { ReactNode } from 'react';
import { DocsLink } from './docs-link';

export function GuideLink({ href, title, children }: { href: string; title: string; children: ReactNode }) {
  return <DocsLink href={href} className="guide-row not-prose"><strong>{title}</strong><span>{children}</span></DocsLink>;
}

export function GuideButton({ href, children }: { href: string; children: ReactNode }) {
  return <DocsLink href={href} className="guide-button not-prose">{children}</DocsLink>;
}
