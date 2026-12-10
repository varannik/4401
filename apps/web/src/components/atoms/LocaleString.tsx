'use client';

import React from 'react';
import { useCurrentLocale } from 'next-i18n-router/client';
import type { SanityLocaleString } from '@/types/sanity-payloads';
import i18nConfig from '../../../i18nConfig';

function LocaleString({ text }: { text: SanityLocaleString }) {
  const currentLocale = useCurrentLocale(i18nConfig) as 'en' | 'ar';
  return <>{text[currentLocale]}</>;
}

export default LocaleString;
