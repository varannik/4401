'use client';

import useEmblaCarousel from 'embla-carousel-react';
import { tv } from 'tailwind-variants';
import type { SanityImageCarousel } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';

const button = tv({
  base: 'w-10 h-10',
  variants: {
    direction: { left: 'rotate-180', right: '' },
  },
});
function ArrowButton({ direction, onClick }: { direction: 'left' | 'right'; onClick: () => void }) {
  return (
    <button className={button({ direction })} onClick={onClick} type="button">
      <svg
        fill="none"
        height="30"
        viewBox="0 0 30 30"
        width="30"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path
          d="M20.3286 15.0142L10.2805 25.133L15.1114 30L30 15L15.1114 -6.50803e-07L10.2955 4.8519L20.3286 15.0142Z"
          fill="white"
        />
        <path
          d="M10.6098 15.0008L5.30542 9.65674L0.00102949 15.0008L5.30542 20.3449L10.6098 15.0008Z"
          fill="white"
        />
      </svg>
    </button>
  );
}

export default function ImageCarousel({ items }: SanityImageCarousel) {
  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: true });

  return (
    <section className="bg-off-white lg:pt-24 lg:pb-40 pb-32">
      <div className="relative">
        <nav className="absolute top-1/2 -translate-y-1/2 left-0 right-0 z-10 w-full flex justify-between px-10">
          <ArrowButton direction="left" onClick={() => emblaMainApi?.scrollPrev()} />
          <ArrowButton direction="right" onClick={() => emblaMainApi?.scrollNext()} />
        </nav>
        <div ref={emblaMainRef}>
          <div className="flex">
            {items.map((item) => (
              <div className="w-full flex-shrink-0" key={item._key}>
                <SanityImage
                  className="w-full"
                  height={550}
                  image={item}
                  key={item._key}
                  width={1440}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
