'use client';

import React, { useState, useEffect, useCallback } from 'react';
import { format } from 'date-fns';
import { Text } from '@repo/ui/text';
import { tv } from 'tailwind-variants';
import useEmblaCarousel from 'embla-carousel-react';
import type { SanityTimelineSlider, SanityTimelineCard } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';

function TimelineCard({ title, date, image }: SanityTimelineCard) {
  return (
    <div className="grid lg:grid-cols-2 gap-x-4 flex-shrink-0 w-full items-center gap-y-10">
      <div className="space-y-4 max-w-[400px]">
        <Text color="canyon" style="h2">
          {format(new Date(date), 'MM.yy')}
        </Text>
        <Text color="rock" style="h2">
          {title}
        </Text>
      </div>
      <SanityImage height={720} image={image} width={1100} />
    </div>
  );
}

const thumbnail = tv({
  base: 'w-[63px] h-[63px] transform rotate-45 block flex-shrink-0 transition-all duration-300',
  variants: {
    isActive: {
      true: 'scale-100 !bg-canyon',
      false: 'scale-[27%]  !bg-rock',
    },
  },
});

function PageBanner({ title, description, items }: SanityTimelineSlider) {
  const [selectedIndex, setSelectedIndex] = useState(0);
  const [emblaThumbsRef, emblaThumbsApi] = useEmblaCarousel({
    loop: false,
    align: 'start',
    containScroll: 'keepSnaps',
    dragFree: true,
  });
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: false });

  const onSelect = useCallback(() => {
    if (!emblaMainApi || !emblaThumbsApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
    emblaThumbsApi.scrollTo(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi, emblaThumbsApi, setSelectedIndex]);

  const onThumbClick = useCallback(
    (index: number) => {
      if (!emblaMainApi || !emblaThumbsApi) return;
      emblaMainApi.scrollTo(index);
      return null;
    },
    [emblaMainApi, emblaThumbsApi]
  );

  useEffect(() => {
    if (!emblaMainApi) return;
    onSelect();
    emblaMainApi.on('select', onSelect);
    emblaMainApi.on('reInit', onSelect);
  }, [emblaMainApi, onSelect]);

  return (
    <section className="w-full  bg-off-white  py-48 relative">
      <div className="container space-y-4">
        <Text color="rock" style="h3">
          {title}
        </Text>
        <Text color="rock" style="bodyCopy">
          {description}
        </Text>
      </div>
      <div className="container overflow-hidden pt-16 !px-4">
        <div className="my-16 relative w-full lg:pl-[calc(100vw/8+27.5px)] overflow-visible">
          <span className="h-[4px] w-screen bg-rock flex absolute top-1/2 translate -translate-y-1/2 left-0" />
          <div ref={emblaThumbsRef}>
            <div className="flex gap-x-[calc(100vw/8)]">
              {items.map((item, index) => {
                const isActive = index === selectedIndex;

                return (
                  <div className=" flex-shrink-0 flex items-start" key={item._key}>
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
        </div>
        <div className="w-full" ref={emblaMainRef}>
          <div className="flex gap-x-10">
            {items.map((item) => (
              <TimelineCard key={item._key} {...item} />
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default PageBanner;
