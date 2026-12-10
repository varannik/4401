'use client';

import React from 'react';
import { tv } from 'tailwind-variants';
import { Text } from '@repo/ui/text';
import type { SanitySettingsQuery } from '@/types/sanity-payloads';
import PageLink from '@/components/atoms/SanityPageLink';
import TranslatedPageLink from '@/components/atoms/TranslatedSanityPageLink';
import LocaleString from '@/components/atoms/LocaleString';
import LocaleSwitcher from './locale-switcher';
import HomeLink from './home-link';

type Props = {
  navItems: SanitySettingsQuery['mainNavigation'];
  headerState: 'top' | 'pinned';
  variant?: 'transparent' | 'default';
};

const header = tv({
  slots: {
    wrapper:
      '[display:none] lg:flex px-4 justify-between fixed top-0 left-0 w-full py-6 z-[5000] lg:px-8 transition-colors duration-200',
    links: 'hover:text-canyon transition-colors duration-200',
    pinnedBackground: 'w-full h-full absolute top-0 left-0 z-[-1]',
  },
  variants: {
    state: {
      top: {},
      pinned: {},
    },
    variant: {
      transparent: {
        wrapper: 'text-off-white',
        pinnedBackground: 'transition-all duration-500 ease z-[-1]',
      },
      default: {
        wrapper: 'text-rock bg-off-white',
      },
    },
  },
  compoundVariants: [
    {
      variant: 'transparent',
      state: 'pinned',
      class: {
        wrapper: 'bg-transparent text-rock',
        pinnedBackground: 'bg-off-white',
      },
    },
    {
      variant: 'transparent',
      state: 'top',
      class: {
        wrapper: 'bg-gradient-to-b from-rock/60 to-transparent',
      },
    },
  ],
});

function DesktopHeader({ navItems, headerState, variant }: Props) {
  const { wrapper, pinnedBackground, links } = header({ state: headerState, variant });

  return (
    <header className={wrapper()}>
      <span className={pinnedBackground()} />
      <HomeLink />
      <nav className="flex items-center gap-x-6">
        {navItems.map((navItem) => {
          if (navItem._type === 'pageLink') {
            return (
              <Text asChild className={links()} key={navItem._key} style="menu">
                <PageLink _type={navItem._type} page={navItem.page}>
                  {navItem.linkText}
                </PageLink>
              </Text>
            );
          }

          if (navItem._type === 'translatedPageLink') {
            return (
              <Text asChild className={links()} key={navItem._key} style="menu">
                <TranslatedPageLink
                  _type={navItem._type}
                  linkText={navItem.linkText}
                  page={navItem.page}
                />
              </Text>
            );
          }

          return (
            <Text asChild className={links()} key={navItem._key} style="menu">
              <a href={navItem.url} rel="noopener noreferrer" target="_blank">
                {navItem._type === 'translatedExternalLink' ? (
                  <LocaleString text={navItem.linkText} />
                ) : (
                  navItem.linkText
                )}
              </a>
            </Text>
          );
        })}
        <LocaleSwitcher />
      </nav>
    </header>
  );
}

export default DesktopHeader;
