'use client';
import React from 'react';
import { tv } from 'tailwind-variants';
import { Text } from '@repo/ui/text';
import { RenderIfCondition } from '@repo/ui/render-if-condition';
import PageLink from '@/components/atoms/SanityPageLink';
import type {
  SanitySettingsQuery,
  SanityPageLink,
  SanityExternalLink,
  SanityTranslatedExternalLink,
  SanityTranslatedPageLink,
  SanityLocaleString,
} from '@/types/sanity-payloads';
import TranslatedPageLink from '@/components/atoms/TranslatedSanityPageLink';
import LocaleExternalLink from '@/components/atoms/LocaleExternalLink';
import LocaleString from '@/components/atoms/LocaleString';
import LanguageChanger from '../header/locale-switcher';
import HomeLink from './home-link';
import { LinkedinLogo, TwitterLogo, InstagramLogo } from './icons';

type Props = {
  data: SanitySettingsQuery;
};

const footerNav = tv({
  base: 'flex justify-between w-full',
});

function FooterNav({
  items,
  className,
}: {
  items?: (
    | SanityPageLink
    | SanityExternalLink
    | SanityTranslatedExternalLink
    | SanityTranslatedPageLink
  )[];
  className?: string;
}) {
  return (
    <nav className={footerNav({ class: className })}>
      {items?.map((navItem) => {
        if (navItem._type === 'pageLink') {
          return (
            <Text asChild color="white" key={navItem._key} style="link">
              <PageLink _type={navItem._type} page={navItem.page}>
                {navItem.linkText}
              </PageLink>
            </Text>
          );
        }

        if (navItem._type === 'translatedPageLink') {
          return (
            <Text asChild color="white" key={navItem._key} style="link">
              <TranslatedPageLink
                _type={navItem._type}
                linkText={navItem.linkText}
                page={navItem.page}
              />
            </Text>
          );
        }

        return (
          <Text asChild color="white" key={navItem._key} style="link">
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
    </nav>
  );
}
const socialLogo = tv({
  base: 'w-[30px] text-off-white',
});

function SocialLogo({
  url,
  logo,
  className,
}: {
  url: SanityLocaleString;
  logo: React.ReactNode;
  className?: string;
}) {
  return (
    <LocaleExternalLink className={socialLogo({ class: className })} url={url}>
      {logo}
    </LocaleExternalLink>
  );
}

function HeaderLayout({ data }: Props) {
  return (
    <footer className="w-full py-24 bg-serpentine [clip-path:polygon(0%_0%,calc(50%-75px)_0%,50%_75px,calc(50%+75px)_0%,100%_0%,100%_100%,0%_100%)] -mt-[75px] relative z-20">
      <div className="flex flex-col items-center justify-center gap-y-6 px-12 md:grid md:grid-cols-[1fr_180px_1fr] md:gap-x-10 container">
        <HomeLink className="md:col-start-2 justify-self-center row-span-2 md:row-start-1" />
        <FooterNav
          className="md:row-start-1 md:col-start-1 md:self-center"
          items={data.footerMenuLeft || []}
        />
        <FooterNav
          className="md:row-start-1 md:col-start-3 md:self-center"
          items={data.footerMenuRight || []}
        />
        <div className="grid items-center grid-cols-3 w-full gap-y-6 md:hidden">
          <Text className="col-span-3" color="white" style="link">
            Follow us
          </Text>
          <RenderIfCondition condition={Boolean(data.twitterUrl)}>
            <SocialLogo logo={<TwitterLogo />} url={data.twitterUrl!} />
          </RenderIfCondition>
          <RenderIfCondition condition={Boolean(data.instagramUrl)}>
            <SocialLogo className="mx-auto" logo={<InstagramLogo />} url={data.instagramUrl!} />
          </RenderIfCondition>
          <RenderIfCondition condition={Boolean(data.linkedinUrl)}>
            <SocialLogo className="ml-auto" logo={<LinkedinLogo />} url={data.linkedinUrl!} />
          </RenderIfCondition>
        </div>
        <div className="hidden md:flex md:col-start-1 md:row-start-2 md:justify-between">
          <Text className="col-span-3" color="white" style="link">
            Follow us
          </Text>
          <RenderIfCondition condition={Boolean(data.twitterUrl)}>
            <SocialLogo className="mx-auto" logo={<TwitterLogo />} url={data.twitterUrl!} />
          </RenderIfCondition>
        </div>
        <div className="hidden md:flex md:col-start-3 md:row-start-2 md:justify-between">
          <RenderIfCondition condition={Boolean(data.instagramUrl)}>
            <SocialLogo className="mx-auto" logo={<InstagramLogo />} url={data.instagramUrl!} />
          </RenderIfCondition>
          <RenderIfCondition condition={Boolean(data.linkedinUrl)}>
            <SocialLogo className="mx-auto" logo={<LinkedinLogo />} url={data.linkedinUrl!} />
          </RenderIfCondition>
        </div>
        <div className="w-full flex justify-center text-off-white col-span-3 mt-10">
          <LanguageChanger />
        </div>
        <div className="flex items-center pt-10 md:col-span-3 md:justify-self-center gap-4">
          <Text color="white" style="bodySmall">
            {/* copyright year */}
            &copy; {new Date().getFullYear()}
          </Text>
          {data.privacyPolicyLink ? (
            <Text asChild color="white" style="link">
              <TranslatedPageLink {...data.privacyPolicyLink} />
            </Text>
          ) : null}
        </div>
      </div>
    </footer>
  );
}

export default HeaderLayout;
