import React from 'react';
import Link from 'next/link';
import { Text } from '@repo/ui/text';
import { RenderIfCondition } from '@repo/ui/render-if-condition';
import SanityImage from '@/components/atoms/SanityImage';
import type { SanityBlogPostListItem } from '@/types/sanity-payloads';

function PostCard({
  _type,
  slug,
  download,
  title,
  subtitle,
  thumbnail,
  category,
}: SanityBlogPostListItem) {
  const href = _type === 'post' ? `/blog/${slug}` : download;
  const Component = _type === 'post' ? Link : 'a';
  const linkTitle = _type === 'post' ? 'Read more' : 'Download';

  return (
    <Component
      className="bg-white group hover:bg-rock hover:text-white transition-all duration-200 grid grid-cols-2 lg:flex lg:flex-col"
      href={href!}
      target={_type === 'post' ? undefined : '_blank'}
    >
      <div className="aspect-[7/8] relative lg:aspect-[5/3]">
        <SanityImage
          className="w-full h-full absolute object-cover"
          height={800}
          image={thumbnail}
          width={800}
        />
        <span className="w-[30px] h-[30px] transform rotate-45 lg:flex bg-white absolute -bottom-[15px] left-1/2 translate -translate-x-1/2 z-0 group-hover:bg-rock transition-all duration-200 hidden" />
      </div>
      <div className="py-6 px-6 relative lg:space-y-4 flex flex-col justify-between flex-1">
        <div className="space-y-3">
          <RenderIfCondition condition={Boolean(category)}>
            <Text
              className="!text-serpentine group-hover:!text-sand transition-all duration-200 lg:hidden"
              style="bodySmall"
            >
              {category?.title}
            </Text>
          </RenderIfCondition>
          <Text style="h5">{title}</Text>
        </div>
        <Text className="hidden lg:block" style="bodySmall">
          {subtitle}
        </Text>
        <div className="pt-4 flex justify-between">
          <Text className="!font-medium" style="bodySmall">
            {linkTitle}
          </Text>
          <RenderIfCondition condition={Boolean(category)}>
            <Text
              className="!text-serpentine group-hover:!text-sand transition-all duration-200 hidden lg:block"
              style="bodySmall"
            >
              {category?.title}
            </Text>
          </RenderIfCondition>
        </div>
      </div>
    </Component>
  );
}

export function PostListSkeleton() {
  return (
    <div className="bg-off-white py-20">
      <div className="container grid lg:grid-cols-3 gap-10">
        {Array.from({ length: 6 }).map((_, index) => (
          <div
            className="bg-white animate-pulse rounded-lg
            h-[300px] lg:h-[480px]"
            key={index}
          />
        ))}
      </div>
    </div>
  );
}

function PostsList({ posts }: { posts: SanityBlogPostListItem[] }) {
  return (
    <div className="bg-off-white py-20">
      <div className="container grid lg:grid-cols-3 gap-10">
        {posts.map((post) => (
          <PostCard key={post._key} {...post} />
        ))}
      </div>
    </div>
  );
}

export default PostsList;
