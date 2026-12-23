/** A feature-table cell: a title, optionally linked to a doc page. Registered in mdx.tsx. */
export function Feature({ title, href }: { title: string; href?: string }) {
  return href ? (
    <a href={href} className="text-fd-primary underline-offset-2 hover:underline">{title}</a>
  ) : (
    <span>{title}</span>
  );
}
