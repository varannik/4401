'use client';

import React from 'react';
import { Text } from '@repo/ui/text';
import { Button } from '@repo/ui/button';
import { RenderIfCondition } from '@repo/ui/render-if-condition';
import { useCurrentLocale } from 'next-i18n-router/client';
import { tv } from 'tailwind-variants';
import type { SanityCTABanner } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';
import PageLink from '../atoms/SanityPageLink';
import ParallaxWindow from '../organisms/ParallaxWindow';
import i18nConfig from '../../../i18nConfig';

const ctaBanner = tv({
  slots: {
    base: 'w-full overflow-hidden py-48 relative lg:h-[690px] xl:h-[800px] flex items-center flex-col justify-center [clip-path:polygon(0%_75px,calc(50%-75px)_75px,50%_0%,calc(50%+75px)_75px,100%_75px,100%_calc(100%-75px),calc(50%+75px)_calc(100%-75px),50%_100%,calc(50%-75px)_calc(100%-75px),0%_calc(100%-75px))] -mt-[75px] -mb-[75px] z-10',
    container: 'relative z-10 max-w-xl text-center space-y-10',
    borderTop: 'w-full h-[75px] lg:h-0 relative',
    borderBottom: 'w-full h-[75px] lg:h-0 relative',
  },
  variants: {
    locale: {
      en: {},
      ar: {},
    },
    alignment: {
      left: {
        container: 'lg:ml-0 lg:text-left',
      },
      right: {
        container: 'lg:mr-0 lg:text-right',
      },
      center: {
        container: 'lg:mx-auto lg:text-center',
      },
    },
    borderTopColor: {
      rock: { borderTop: 'bg-rock' },
      'off-white': { borderTop: 'bg-off-white' },
      serpentine: { borderTop: 'bg-serpentine' },
      canyon: { borderTop: 'bg-canyon' },
      earth: { borderTop: 'bg-earth' },
      olivine: { borderTop: 'bg-olivine' },
      sand: { borderTop: 'bg-sand' },
      shale: { borderTop: 'bg-shale' },
      calcite: { borderTop: 'bg-calcite' },
      white: { borderTop: 'bg-white' },
    },
    borderBottomColor: {
      rock: { borderBottom: 'bg-rock' },
      'off-white': { borderBottom: 'bg-off-white' },
      serpentine: { borderBottom: 'bg-serpentine' },
      canyon: { borderBottom: 'bg-canyon' },
      earth: { borderBottom: 'bg-earth' },
      olivine: { borderBottom: 'bg-olivine' },
      sand: { borderBottom: 'bg-sand' },
      shale: { borderBottom: 'bg-shale' },
      calcite: { borderBottom: 'bg-calcite' },
      white: { borderBottom: 'bg-white' },
    },
  },
  compoundVariants: [
    {
      locale: 'ar',
      alignment: 'left',
      class: {
        container: 'lg:ml-0 lg:text-right',
      },
    },
  ],
  defaultVariants: {
    alignment: 'left',
    borderTopColor: 'off-white',
    borderBottomColor: 'off-white',
  },
});

function CTABanner({
  title,
  description,
  image,
  alignment,
  cta,
  borderTopColor,
  borderBottomColor,
}: SanityCTABanner) {
  const currentLocale = useCurrentLocale(i18nConfig) as 'en' | 'ar';

  const { container, base, borderTop, borderBottom } = ctaBanner({
    alignment,
    borderTopColor,
    borderBottomColor,
    locale: currentLocale,
  });

  return (
    <>
      <span className={borderTop()} />
      <section className={base()}>
        <article className="container">
          <div className={container()}>
            <Text color="white" style="h4">
              {title}
            </Text>
            <RenderIfCondition condition={Boolean(description)}>
              <Text color="white" style="h5">
                {description}
              </Text>
            </RenderIfCondition>
            {Boolean(cta?.page) && (
              <Button asChild style="solidHigh">
                <PageLink _type={cta!._type} page={cta!.page}>
                  {cta?.linkText}
                </PageLink>
              </Button>
            )}
          </div>
        </article>
        <ParallaxWindow className="w-full h-full absolute top-0" offset={200}>
          <SanityImage
            className="object-cover object-center h-full w-full absolute top-0 left-0 z-0"
            height={1080}
            image={image}
            width={1920}
          />
        </ParallaxWindow>
      </section>
      <span className={borderBottom()} />
    </>
  );
}

export default CTABanner;
