'use client';

import React from 'react';
import useEmblaCarousel from 'embla-carousel-react';
import { Text } from '@repo/ui/text';
import { tv } from 'tailwind-variants';
import { Button } from '@repo/ui/button';
import Link from 'next/link';
import SanityImage from '@/components/atoms/SanityImage';
import type { SanityFeaturedPostListItem } from '@/types/sanity-payloads';
import { DotButton, useDotButton } from '@/components/atoms/EmblaDotButton';

type Props = {
  posts: SanityFeaturedPostListItem[];
};

function FeaturedPostCard({
  _type,
  featureImage,
  title,
  subtitle,
  slug,
  download,
}: SanityFeaturedPostListItem) {
  const href = _type === 'post' ? `/blog/${slug}` : download;
  const LinkComponent = _type === 'post' ? Link : 'a';
  const linkTitle = _type === 'post' ? 'Read more' : 'Download';

  return (
    <div className="grid gap-y-6 lg:grid-cols-12 lg:gap-x-16 flex-shrink-0 w-full">
      <div className="lg:col-start-6 lg:col-span-7 lg:row-start-1">
        <SanityImage className="w-full h-auto" height={420} image={featureImage} width={700} />
      </div>
      <div className="space-y-6 lg:row-start-1 lg:self-center lg:col-start-2 lg:col-end-6 2xl:col-end-5">
        <Text style="h2">{title}</Text>
        <Text style="bodyCopy">{subtitle}</Text>
        <Button asChild style="solidMedium">
          <LinkComponent href={href!} target={_type === 'post' ? undefined : '_blank'}>
            {linkTitle}
          </LinkComponent>
        </Button>
      </div>
    </div>
  );
}
const paginationButton = tv({
  base: 'w-[12px] h-[12px] border-off-white border transform rotate-45 transition-colors duration-200',
  variants: {
    isActive: {
      true: '!bg-off-white',
      false: 'bg-transparent',
    },
  },
});

function FeaturedPosts({ posts }: Props) {
  const [emblaMainRef, emblaApi] = useEmblaCarousel({ loop: false });

  const { selectedIndex, scrollSnaps, onDotButtonClick } = useDotButton(emblaApi);

  return (
    <div className="bg-serpentine text-off-white py-10 lg:py-32 relative">
      <div className="overflow-hidden px-8 2xl:px-24" ref={emblaMainRef}>
        <div className="flex gap-x-10 2xl:gap-24">
          {posts.map((post) => (
            <FeaturedPostCard key={post._key} {...post} />
          ))}
        </div>
      </div>
      <div className="flex gap-x-4 pt-12 justify-center lg:absolute lg:left-1/2 lg:-translate-x-1/2 bottom-12">
        {scrollSnaps.map((_, index) => (
          <DotButton
            className={paginationButton({ isActive: selectedIndex === index })}
            key={index}
            onClick={() => {
              onDotButtonClick(index);
            }}
          />
        ))}
      </div>
    </div>
  );
}

export default FeaturedPosts;
