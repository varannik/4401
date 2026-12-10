'use client';

import React from 'react';
import Link, { type LinkProps } from 'next/link';
import type { SanityTranslatedPageLink } from '@/types/sanity-payloads';
import { resolveHref } from '@/sanity/lib/utils';
import LocaleString from './LocaleString';

function PageLink({
  page,
  linkText,
  ...props
}: Omit<SanityTranslatedPageLink, '_key'> & Omit<LinkProps, 'href'>) {
  const href = resolveHref(page._type, page.slug);
  return (
    <Link {...props} href={href!}>
      <LocaleString text={linkText} />
    </Link>
  );
}

export default PageLink;
