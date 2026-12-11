'use client';

import React, { useState, useCallback, useEffect } from 'react';
import dynamic from 'next/dynamic';
import { Text } from '@repo/ui/text';
import useEmblaCarousel from 'embla-carousel-react';
import { tv } from 'tailwind-variants';
import { type SanityAnimationBlock, type SanityAnimationSlide } from '@/types/sanity-payloads';
import SanityPortableText from '../atoms/SanityPortableText';

// lottie-web uses `document` as soon as it loads, so it can only run in the browser.
// Rendering it on the server crashed the page with "document is not defined".
const Lottie = dynamic(() => import('react-lottie-player'), { ssr: false });

function TextSlide({ title, description }: SanityAnimationSlide) {
  return (
    <div className="w-full flex-shrink-0 text-off-white space-y-4 px-6 text-left lg:px-20">
      <Text style="h3">{title}</Text>
      <SanityPortableText value={description} variant="small" />
    </div>
  );
}

const lottieAnimation = tv({
  base: 'w-full h-full absolute inset-0 top-0 left-0',
  variants: {
    isActive: {
      true: 'opacity-100',
      false: 'opacity-0',
    },
  },
});

function LottieAnimation({
  url,
  onAnimationEnd,
  isActive,
}: {
  url: string;
  onAnimationEnd?: () => void;
  isActive: boolean;
}) {
  return (
    <Lottie
      className={lottieAnimation({ isActive })}
      goTo={!isActive ? 0 : undefined}
      loop={false}
      onComplete={() => {
        onAnimationEnd && onAnimationEnd();
      }}
      path={url}
      play={isActive}
    />
  );
}

const thumbnail = tv({
  base: 'w-[18px] h-[18px] transform rotate-45 block flex-shrink-0 transition-all duration-300',
  variants: {
    isActive: {
      true: 'scale-[110%] lg:scale-[160%] !bg-canyon',
      false: 'scale-100  !bg-off-white',
    },
  },
});

function AnimationBlock({ items }: SanityAnimationBlock) {
  const [currentSlide, setCurrentSlide] = useState(0);
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: true });

  function handleAnimationEnd() {
    if (emblaMainApi) {
      emblaMainApi.scrollNext();
    }
  }

  const onSelect = useCallback(() => {
    if (!emblaMainApi) return;

    setCurrentSlide(() => emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi]);

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaMainApi) return;
      emblaMainApi.scrollTo(index);
      return null;
    },
    [emblaMainApi]
  );

  useEffect(() => {
    if (!emblaMainApi) return;
    onSelect();
    emblaMainApi.on('select', onSelect);
    emblaMainApi.on('reInit', onSelect);
  }, [emblaMainApi, onSelect]);

  return (
    <div className="bg-off-white pb-12 lg:py-64 text-center grid grid-cols-12">
      <div className="col-span-12 h-[380px] lg:col-span-7 lg:h-full bg-off-white relative">
        {items.map((item, index) => (
          <LottieAnimation
            isActive={index === currentSlide}
            key={item._key}
            onAnimationEnd={handleAnimationEnd}
            url={item.animation.url}
          />
        ))}
      </div>
      <div className="col-span-12 lg:col-span-5 bg-black overflow-hidden space-y-16 py-16 lg:aspect-square">
        <div className="relative px-6 lg:px-20">
          <span className="h-[4px] w-[calc(100%-3rem)] left-6 bg-off-white flex absolute top-1/2 translate -translate-y-1/2 lg:w-[calc(100%-10rem)] lg:left-20" />

          <div className="flex justify-between">
            {items.map((item, index) => {
              const isActive = index === currentSlide;

              return (
                <div className="" key={item._key}>
                  <button
                    className={thumbnail({ isActive })}
                    onClick={() => onThumbClick(index)}
                    type="button"
                  />
                </div>
              );
            })}
          </div>
        </div>
        <div ref={emblaMainRef}>
          <div className="flex">
            {items.map((item) => (
              <TextSlide {...item} key={item._key} />
            ))}
          </div>
        </div>
      </div>
    </div>
  );
}

export default AnimationBlock;
