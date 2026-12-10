import React from 'react';
import { Text } from '@repo/ui/text';
import type { SanityCardGrid, SanityGridCard } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';

function GridCard({ title, description, image }: SanityGridCard) {
  return (
    <article className="space-y-4">
      <SanityImage className="w-24" height={400} image={image} width={400} />
      <Text color="rock" style="h5">
        {title}
      </Text>
      <Text color="rock" style="bodySmall">
        {description}
      </Text>
    </article>
  );
}

function CardGrid({ title, cards }: SanityCardGrid) {
  return (
    <section className="bg-off-white py-16 lg:py-40">
      <div className="container grid grid-cols-2 gap-x-4 gap-y-10 lg:grid-cols-5 md:gap-x-8 lg:gap-x-10 lg:gap-y-24">
        <Text className="col-span-2 lg:col-span-5" color="rock" style="h2">
          {title}
        </Text>
        {cards?.map((card) => <GridCard key={card._key} {...card} />)}
      </div>
    </section>
  );
}

export default CardGrid;
