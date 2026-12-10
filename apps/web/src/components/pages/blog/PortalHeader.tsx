'use client';

import React from 'react';
import { Text } from '@repo/ui/text';
import { tv } from 'tailwind-variants';
import { useCurrentLocale } from 'next-i18n-router/client';
import i18nConfig from '../../../../i18nConfig';

type Props = {
  title: string;
  subtitle: string;
};

const portalHeader = tv({
  slots: {
    base: 'w-full bg-off-white grid grid-cols-2 h-[440px] lg:h-auto overflow-hidden',
    background:
      'hidden lg:block space-y-4 col-span-2 row-start-1 row-end-1 self-center relative z-10',
  },
  variants: {
    locale: {
      en: {
        background: 'lg:col-start-2',
      },
      ar: {
        background: 'col-start-1 col-end-2',
      },
    },
  },
});

function PortalHeader({ title, subtitle }: Props) {
  const currentLocale = useCurrentLocale(i18nConfig) as 'en' | 'ar';

  const { base, background } = portalHeader({ locale: currentLocale });
  return (
    <div className={base()}>
      <div className="container space-y-4 col-start-1 col-span-2 row-start-1 row-end-1 self-center relative z-10">
        <Text style="h1">{title}</Text>
        <Text style="h5">{subtitle}</Text>
      </div>
      <svg
        className={background()}
        fill="none"
        viewBox="0 0 720 635"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M540.379 -99.6582L810.758 174.462L940.805 42.6727L540 -363.5L139.194 42.6727L268.838 174.053L540.379 -99.6582ZM540 728.056L0 180.825V448.269L540 995.5L1080 448.269V180.825L540 728.056ZM397.214 310.196L540.01 165.489L682.805 310.197L540.01 454.904L397.214 310.196Z"
          fill="#BDB190"
        />
      </svg>
      <svg
        className="w-full translate translate-x-6 h-[440px] lg:h-[540px] col-span-1 col-start-2 row-start-1 row-end-1 lg:hidden"
        viewBox="0 0 219 540"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M219.138 120.071L316.275 218.947L362.995 171.41L219.002 24.9023L75.0088 171.41L121.585 218.799L219.138 120.071ZM219 418.63L25 221.242V317.71L219 515.098L413 317.71V221.242L219 418.63ZM167.704 267.907L219.005 215.71L270.305 267.907L219.005 320.103L167.704 267.907Z"
          fill="#BDB190"
        />
      </svg>
    </div>
  );
}

export default PortalHeader;
