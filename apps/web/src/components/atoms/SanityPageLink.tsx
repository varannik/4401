import React from 'react';
import Link, { type LinkProps } from 'next/link';
import type { SanityPageLink } from '@/types/sanity-payloads';
import { resolveHref } from '@/sanity/lib/utils';

function PageLink({
  page,
  children,
  linkText,
  ...props
}: Omit<SanityPageLink, '_key'> & {
  children: React.ReactNode;
} & Omit<LinkProps, 'href'>) {
  const href = resolveHref(page._type, page.slug);

  return (
    <Link {...props} href={href!}>
      {linkText || children}
    </Link>
  );
}

export default PageLink;
