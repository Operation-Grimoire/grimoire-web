'use client';
import { usePathname } from 'next/navigation';
import { DocsLink as Link } from './docs-link';

export function SidebarTabs() {
  const pathname = usePathname().replace(/\/$/, '') || '/';
  const isDev =
    pathname.startsWith('/docs/extensions') || pathname.startsWith('/docs/development');

  return (
    <nav className="docs-sidebar-tabs" aria-label="Documentation sections">
      <Link
        href="/docs/"
        className="docs-sidebar-tab"
        data-active={!isDev ? 'true' : 'false'}
        aria-current={!isDev ? 'page' : undefined}
      >
        For readers
      </Link>
      <Link
        href="/docs/extensions/"
        className="docs-sidebar-tab"
        data-active={isDev ? 'true' : 'false'}
        aria-current={isDev ? 'page' : undefined}
      >
        Developers
      </Link>
    </nav>
  );
}
