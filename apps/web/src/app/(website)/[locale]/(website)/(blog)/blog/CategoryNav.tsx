'use client';

import React from 'react';
import { usePathname, useSearchParams } from 'next/navigation';
import { Text } from '@repo/ui/text';
import { tv } from 'tailwind-variants';
import Link from 'next/link';
import type { SanityBlogPortalQuery } from '@/types/sanity-payloads';

const categoryLink = tv({
  base: 'transition-all duration-200',
  variants: {
    isActive: {
      true: '!text-canyon underline',
      false: '!text-rock',
    },
  },
});

function CategoryNav({ categories }: { categories: SanityBlogPortalQuery['categories'] }) {
  const pathname = usePathname();
  const searchParams = useSearchParams();

  const createCategoryURL = (category: string) => {
    const params = new URLSearchParams(searchParams);
    if (category === 'all') {
      params.delete('page');
      params.delete('category');
      return `${pathname}?${params.toString()}`;
    }

    params.delete('page');
    params.set('category', category);
    return `${pathname}?${params.toString()}`;
  };

  return (
    <div className="flex gap-x-2 px-4 bg-white py-4 justify-center lg:gap-x-16">
      <Text
        asChild
        className={categoryLink({ isActive: searchParams.get('category') === null })}
        key="category-all"
        style="bodySmall"
      >
        <Link href={createCategoryURL('all')} scroll={false}>
          See All
        </Link>
      </Text>
      {categories.map((category) => {
        const isActive = searchParams.get('category') === category.slug;

        return (
          <Text asChild className={categoryLink({ isActive })} key={category._id} style="bodySmall">
            <Link href={createCategoryURL(category.slug)} scroll={false}>
              {category.title}
            </Link>
          </Text>
        );
      })}
    </div>
  );
}

export default CategoryNav;
