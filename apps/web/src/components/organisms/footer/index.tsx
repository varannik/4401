import React from 'react';
import dynamic from 'next/dynamic';
import { draftMode } from 'next/headers';
import { loadSettings } from '@/sanity/loader/loadQuery';
import FooterLayout from './footer-layout';

const FooterPreview = dynamic(() => import('./footer-preview'));

async function Footer() {
  const initial = await loadSettings();
  if ((await draftMode()).isEnabled) {
    return <FooterPreview initial={initial} />;
  }

  return <FooterLayout data={initial.data} />;
}

export default Footer;
