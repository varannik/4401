import React from 'react';
import { tv, type VariantProps } from 'tailwind-variants';
import { Slot } from '@radix-ui/react-slot';

const text = tv({
  base: 'ui-tracking-normal',
  variants: {
    style: {
      h1: 'ui-text-4xl lg:ui-text-6xl ui-font-semibold ui-leading-[4.375rem]',
      h2: 'ui-text-2xl lg:ui-text-[2.5rem] ui-font-semibold ui-leading-[3.125rem]',
      h3: 'ui-text-2xl lg:ui-text-[2.188rem] ui-font-semibold ui-leading-[2.813rem]',
      h4: 'ui-text-2xl lg:ui-text-3xl ui-font-medium ui-leading-10',
      h5: 'ui-text-2xl lg:ui-text-2xl ui-font-medium ui-leading-8',
      menu: 'ui-text-2xl lg:ui-text-lg ui-font-medium',
      link: 'ui-text-base ui-font-medium ui-leading-7',
      bodyCopy: 'ui-text-xl ui-font-normal ui-leading-7',
      bodySmall: 'ui-text-base ui-font-normal ui-leading-7',
    },
    color: {
      rock: 'ui-text-rock',
      white: 'ui-text-off-white',
      serpentine: 'ui-text-serpentine',
      canyon: 'ui-text-canyon',
      earth: 'ui-text-earth',
      olivine: 'ui-text-olivine',
      sand: 'ui-text-sand',
      shale: 'ui-text-shale',
      calcite: 'ui-text-calcite',
      inherit: 'ui-text-inherit',
    },
  },
  defaultVariants: {
    style: 'bodyCopy',
    color: 'inherit',
  },
});

type TextVariants = VariantProps<typeof text>;

interface TextProps extends TextVariants {
  children: React.ReactNode;
  tag?: 'p' | 'div' | 'span' | 'h1' | 'h2' | 'h3' | 'h4' | 'h5' | 'li';
  asChild?: boolean;
  className?: string;
}

export function Text({
  children,
  className,
  tag = 'p',
  asChild,
  ...props
}: TextProps): React.JSX.Element {
  const Component = asChild ? Slot : tag;
  return <Component className={text({ ...props, class: className })}>{children}</Component>;
}
