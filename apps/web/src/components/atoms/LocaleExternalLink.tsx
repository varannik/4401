'use client';

import React from 'react';
import { useCurrentLocale } from 'next-i18n-router/client';
import type { SanityLocaleString } from '@/types/sanity-payloads';
import i18nConfig from '../../../i18nConfig';

function LocaleExternalLink({
  url,
  children,
  className,
}: {
  url: SanityLocaleString;
  children: React.ReactNode;
  className?: string;
}) {
  const currentLocale = useCurrentLocale(i18nConfig) as 'en' | 'ar';
  return (
    <a className={className} href={url[currentLocale]} rel="noopener noreferrer" target="_blank">
      {children}
    </a>
  );
}

export default LocaleExternalLink;
