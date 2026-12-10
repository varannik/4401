'use client';

import { type QueryResponseInitial } from '@sanity/react-loader/rsc';
import { postsBySlugQuery } from '@/sanity/lib/queries';
import { useQuery } from '@/sanity/loader/useQuery';
import type { SanityPost } from '@/types/sanity-payloads';
import PostTemplate from './PostTemplate';

type Props = {
  params: { slug: string; locale: string };
  initial: QueryResponseInitial<SanityPost | null>;
};

export default function PostPreview(props: Props) {
  const { initial, params } = props;

  const { data, encodeDataAttribute } = useQuery<SanityPost | null>(
    postsBySlugQuery,
    { language: params.locale, slug: params.slug },
    {
      initial,
    }
  );

  if (!data) {
    return (
      <div className="text-center">Please start editing your Home document to see the preview!</div>
    );
  }

  return <PostTemplate data={data} encodeDataAttribute={encodeDataAttribute} />;
}
