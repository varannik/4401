'use client';

import React, { useState } from 'react';
import { useScrollLock } from 'usehooks-ts';
import { AnimatePresence, motion } from 'framer-motion';
import { tv } from 'tailwind-variants';
import { Text } from '@repo/ui/text';
import type { SanitySettingsQuery } from '@/types/sanity-payloads';
import PageLink from '@/components/atoms/SanityPageLink';
import TranslatedPageLink from '@/components/atoms/TranslatedSanityPageLink';
import LocaleString from '@/components/atoms/LocaleString';
import LanguageChanger from './locale-switcher';
import HomeLink from './home-link';

type Props = {
  navItems: SanitySettingsQuery['mainNavigation'];
  headerState: 'top' | 'pinned';
  variant?: 'transparent' | 'default';
};

const header = tv({
  slots: {
    wrapper:
      'flex lg:[display:none] px-4 justify-between fixed top-0 left-0 w-full py-6 z-[5000] transition-colors duration-200',
    links: 'hover:text-canyon transition-colors duration-200',
    pinnedBackground: 'w-full h-full absolute top-0 left-0 transition-all duration-500 ease z-[-1]',
  },
  variants: {
    variant: {
      transparent: {
        wrapper: 'bg-gradient-to-b from-rock/60 to-transparent',
      },
      default: {
        wrapper: 'text-rock bg-off-white',
      },
    },
    state: {
      top: {},
      pinned: {},
    },
    isMenuOpen: {
      true: {
        wrapper: 'bg-rock text-off-white',
      },
      false: {},
    },
  },
  compoundVariants: [
    {
      variant: 'transparent',
      state: 'pinned',
      isMenuOpen: false,
      class: {
        wrapper: 'bg-transparent text-rock',
        pinnedBackground: 'bg-off-white',
      },
    },
    {
      variant: 'transparent',
      state: 'top',
      class: {
        wrapper: 'bg-gradient-to-b from-rock/60 to-transparent text-off-white',
      },
    },
  ],
});

function MobileHeader({ navItems, headerState, variant = 'transparent' }: Props) {
  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const { wrapper, pinnedBackground, links } = header({ state: headerState, variant, isMenuOpen });

  const { lock, unlock } = useScrollLock({
    autoLock: false,
  });

  function toggleMenu() {
    setIsMenuOpen(!isMenuOpen);
    if (!isMenuOpen) {
      lock();
    }
    if (isMenuOpen) {
      unlock();
    }
  }

  return (
    <>
      <header className={wrapper()}>
        <span className={pinnedBackground()} />
        <HomeLink />
        <button
          className="ui-font-medium ui-text-lg text-inherit cursor-pointer"
          onClick={toggleMenu}
          type="button"
        >
          {isMenuOpen ? 'Close' : 'Menu'}
        </button>
      </header>
      <AnimatePresence>
        {isMenuOpen ? (
          <motion.div
            animate={{ opacity: 1 }}
            className="bg-rock w-full h-screen fixed top-0 left-0 z-[4999] flex flex-col px-4 items-center justify-center"
            exit={{ opacity: 0 }}
            initial={{ opacity: 0 }}
          >
            <nav className="flex flex-col text-center gap-y-6">
              {navItems.map((navItem) => {
                if (navItem._type === 'pageLink') {
                  return (
                    <Text asChild className={links()} color="white" key={navItem._key} style="menu">
                      <PageLink _type={navItem._type} onClick={toggleMenu} page={navItem.page}>
                        {navItem.linkText}
                      </PageLink>
                    </Text>
                  );
                }

                if (navItem._type === 'translatedPageLink') {
                  return (
                    <Text asChild className={links()} color="white" key={navItem._key} style="menu">
                      <TranslatedPageLink
                        _type={navItem._type}
                        linkText={navItem.linkText}
                        onClick={toggleMenu}
                        page={navItem.page}
                      />
                    </Text>
                  );
                }

                return (
                  <Text asChild className={links()} color="white" key={navItem._key} style="menu">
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
              <div className="text-off-white mt-6">
                <LanguageChanger />
              </div>
            </nav>
          </motion.div>
        ) : null}
      </AnimatePresence>
    </>
  );
}

export default MobileHeader;
