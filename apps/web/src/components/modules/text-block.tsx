import React from 'react';
import { Text } from '@repo/ui/text';
import { tv } from 'tailwind-variants';
import { type SanityTextBlock } from '@/types/sanity-payloads';
import SanityPortableText from '../atoms/SanityPortableText';

const textBlockVariants = tv({
  slots: {
    base: '',
    heading: 'mb-4',
  },
  variants: {
    variant: {
      singleColumn: { base: 'max-w-4xl mx-auto', heading: 'space-y-4' },
      twoColumn: {
        base: 'grid grid-cols-1 lg:grid-cols-2 gap-x-10 max-w-6xl mx-auto',
        heading: 'lg:col-span-2',
      },
    },
  },
});

function TextBlock({ title, text, variant = 'singleColumn', textTwoColumn }: SanityTextBlock) {
  const { base, heading } = textBlockVariants({ variant });
  return (
    <div className="px-10 py-28 lg:py-32 bg-off-white relative z-10 lg:[clip-path:polygon(0%_0%,calc(50%-75px)_0%,50%_75px,calc(50%+75px)_0%,100%_0%,100%_100%,0%_100%)]">
      <div className={base()}>
        <Text className={heading()} style="h4">
          {title}
        </Text>
        <div className="space-y-4">
          <SanityPortableText value={text} />
        </div>
        {variant === 'twoColumn' && Boolean(textTwoColumn) && (
          <div>
            <SanityPortableText value={textTwoColumn!} />
          </div>
        )}
      </div>
    </div>
  );
}

export default TextBlock;
