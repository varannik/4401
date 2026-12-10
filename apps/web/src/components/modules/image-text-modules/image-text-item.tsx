import React from 'react';
import { tv } from 'tailwind-variants';
import { cleanString } from '@/sanity/lib/utils';
import type { SanityImageTextItem } from '@/types/sanity-payloads';
import SanityPortableText from '../../atoms/SanityPortableText';
import SanityImage from '../../atoms/SanityImage';
import ParallaxWindow from '../../organisms/ParallaxWindow';

const imageTextItem = tv({
  slots: {
    container: 'w-full grid grid-cols-1 lg:grid-cols-2 overflow-hidden',
    image: 'aspect-square w-full relative lg:row-start-1 overflow-hidden lg:aspect-auto',
    textBg: 'w-full h-full absolute top-0 left-0 z-0',
    textWrapper:
      'w-full px-10 py-16 lg:min-h-[600px] lg:px-24 lg:row-start-1 relative overflow-visible xl:py-32 lg:flex lg:flex-col lg:items-center lg:justify-center xl:px-32',
    triangle: '',
  },
  variants: {
    isFirstChild: {
      true: '',
      false: '',
    },
    isGroupItem: {
      true: {
        triangle:
          'w-[0px] h-[0px] border-l-[64px] border-r-[64px] border-l-transparent border-r-transparent border-t-[64px] z-40 absolute -bottom-[64px] left-1/2 -translate-x-1/2 lg:border-r-[74px] lg:border-l-[74px] lg:border-t-[74px]',
      },
      false: {
        triangle: 'hidden',
      },
    },
    bgColor: {
      rock: {
        container: 'bg-rock text-off-white',
        textBg: 'bg-rock',
        triangle: 'border-t-rock',
      },
      serpentine: {
        textWrapper: 'text-off-white',
        textBg: 'bg-serpentine',
        triangle: 'border-t-serpentine',
      },
      'off-white': {
        textWrapper: ' text-rock',
        textBg: 'bg-off-white',
        triangle: 'border-t-off-white',
      },
      canyon: {
        textWrapper: 'text-off-white',
        textBg: 'bg-canyon',
        triangle: 'border-t-canyon',
      },
      earth: {
        textWrapper: ' text-off-white',
        textBg: 'bg-earth',
        triangle: 'border-t-earth',
      },
      olivine: {
        textWrapper: ' text-off-white',
        textBg: 'bg-olivine',
        triangle: 'border-t-olivine',
      },
      sand: {
        textWrapper: 'text-rock',
        textBg: 'bg-sand',
        triangle: 'border-t-sand',
      },
      shale: {
        textWrapper: ' text-off-white',
        textBg: 'bg-shale',
        triangle: 'border-t-shale',
      },
      calcite: {
        textWrapper: ' text-rock',
        textBg: 'bg-calcite',
        triangle: 'border-t-calcite',
      },
    },
    imagePosition: {
      left: {
        image: 'lg:col-start-1',
        textWrapper: 'lg:col-start-2 ',
      },
      right: {
        image: 'lg:col-start-2',
        textWrapper: 'lg:col-start-1',
      },
    },
  },
  compoundVariants: [
    {
      isFirstChild: true,
      class: {
        textBg:
          '[clip-path:polygon(0%_0%,calc(50%-75px)_0%,50%_75px,calc(50%+75px)_0%,100%_0%,100%_100%,0%_100%)]',
        textWrapper: 'pt-24',
      },
    },
    {
      isFirstChild: true,
      imagePosition: 'left',
      class: {
        image: 'lg:[clip-path:polygon(calc(100%-75px)_0,100%_75px,100%_100%,0_100%,0_0)]',
        textBg: 'lg:[clip-path:polygon(75px_0,100%_0,100%_100%,0_100%,0_75px)]',
      },
    },
    {
      isFirstChild: true,
      imagePosition: 'right',
      class: {
        textBg: 'lg:[clip-path:polygon(calc(100%-75px)_0,100%_75px,100%_100%,0_100%,0_0)]',
        image: 'lg:[clip-path:polygon(75px_0,100%_0,100%_100%,0_100%,0_75px)]',
      },
    },
  ],
  defaultVariants: {
    bgColor: 'rock',
    imagePosition: 'left',
    isFirstChild: false,
  },
});

export default function ImageTextItem({
  text,
  image,
  imagePosition,
  bgColor,
  isFirstChild,
  isGroupItem,
}: SanityImageTextItem & { isFirstChild?: boolean; isGroupItem?: boolean }) {
  const {
    container,
    image: imageClass,
    textBg,
    textWrapper,
    triangle,
  } = imageTextItem({
    bgColor: cleanString(bgColor),
    imagePosition: cleanString(imagePosition),
    isFirstChild,
    isGroupItem,
  });

  return (
    <article className={container()}>
      <div className={textWrapper()}>
        <div className="max-w-[540px] mx-auto relative z-10">
          <SanityPortableText value={text} />
        </div>
        <span className={triangle()} />
        <span className={textBg()} />
      </div>
      <ParallaxWindow className={imageClass()} offset={200}>
        <SanityImage
          className="w-full h-[101%] absolute top-0 left-0 object-cover"
          height={1900}
          image={image}
          priority
          width={1900}
        />
      </ParallaxWindow>
    </article>
  );
}
