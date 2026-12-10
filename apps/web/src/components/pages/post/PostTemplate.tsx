import React from 'react';
import Link from 'next/link';
import type { EncodeDataAttributeCallback } from '@sanity/react-loader/rsc';
import { Button } from '@repo/ui/button';
import { RenderIfCondition } from '@repo/ui/render-if-condition';
import type { SanityPost } from '@/types/sanity-payloads';
import SanityPortableText from '@/components/atoms/SanityPortableText';
import PostHeader from './PostHeader';

type Props = {
  data: SanityPost;
  encodeDataAttribute?: EncodeDataAttributeCallback;
};

function PostPager({
  previousPost,
  nextPost,
}: {
  previousPost: SanityPost['previousPost'];
  nextPost: SanityPost['nextPost'];
}) {
  return (
    <div className="flex justify-between px-4 lg:px-16 pt-10">
      <RenderIfCondition condition={Boolean(previousPost)} fallback={<div className="w-1/2" />}>
        <Button asChild iconPosition="left" style="typeStyle">
          <Link href={`/blog/${previousPost?.slug}`}>Previous post</Link>
        </Button>
      </RenderIfCondition>
      <RenderIfCondition condition={Boolean(nextPost)}>
        <Button asChild style="typeStyle">
          <Link href={`/blog/${nextPost?.slug}`}>Next post</Link>
        </Button>
      </RenderIfCondition>
    </div>
  );
}

function PostTemplate({ data }: Props) {
  return (
    <>
      <PostHeader
        featureImage={data.featureImage}
        postDate={data.postDate}
        subtitle={data.subtitle}
        title={data.title}
      />
      <div className="px-4">
        <div className="bg-off-white max-w-[960px] mx-auto [clip-path:polygon(0%_0%,calc(50%-75px)_0%,50%_75px,calc(50%+75px)_0%,100%_0%,100%_100%,0%_100%)] -mt-[75px] py-32 px-">
          <SanityPortableText value={data.post} variant="blog" />
          <PostPager nextPost={data.nextPost} previousPost={data.previousPost} />
        </div>
      </div>
    </>
  );
}

export default PostTemplate;
