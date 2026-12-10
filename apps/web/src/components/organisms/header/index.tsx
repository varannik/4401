import React from 'react';
import dynamic from 'next/dynamic';
import { draftMode } from 'next/headers';
import { loadSettings } from '@/sanity/loader/loadQuery';
import HeaderLayout from './header-layout';

const HeaderPreview = dynamic(() => import('./header-preview'));

async function Header({ variant = 'transparent' }: { variant?: 'default' | 'transparent' }) {
  const initial = await loadSettings();
  if ((await draftMode()).isEnabled) {
    return <HeaderPreview initial={initial} variant={variant} />;
  }

  return <HeaderLayout data={initial.data} variant={variant} />;
}

export default Header;
