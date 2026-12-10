'use client';
import React, { useEffect, useState } from 'react';
import { useScroll } from 'framer-motion';
import type { SanitySettingsQuery } from '@/types/sanity-payloads';
import DesktopHeader from './desktop-header';
import MobileHeader from './mobile-header';

export type HeaderVariant = 'transparent' | 'default';

type Props = {
  data: SanitySettingsQuery;
  variant?: HeaderVariant;
};

type HeaderStates = 'top' | 'pinned';

function HeaderLayout({ data, variant = 'transparent' }: Props) {
  const [headerState, setHeaderState] = useState<HeaderStates>('top');

  const { scrollY } = useScroll();

  useEffect(() => {
    scrollY.on('change', () => {
      const currentScrolledPixels = scrollY.get();

      if (currentScrolledPixels < 80) {
        setHeaderState('top');
      } else {
        setHeaderState('pinned');
      }
    });
  }, [scrollY]);

  return (
    <>
      <DesktopHeader headerState={headerState} navItems={data.mainNavigation} variant={variant} />
      <MobileHeader headerState={headerState} navItems={data.mainNavigation} variant={variant} />
    </>
  );
}

export default HeaderLayout;
