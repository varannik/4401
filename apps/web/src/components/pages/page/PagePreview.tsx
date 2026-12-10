'use client';

import { type QueryResponseInitial } from '@sanity/react-loader/rsc';
import { pagesBySlugQuery } from '@/sanity/lib/queries';
import { useQuery } from '@/sanity/loader/useQuery';
import type { SanityPage } from '@/types/sanity-payloads';
import PageTemplate from './PageTemplate';

type Props = {
  params: { slug: string; locale: string };
  initial: QueryResponseInitial<SanityPage | null>;
};

export default function PagePreview(props: Props) {
  const { initial, params } = props;
  const { data, encodeDataAttribute } = useQuery<SanityPage | null>(
    pagesBySlugQuery,
    { ...params, language: params.locale },
    {
      initial,
    }
  );

  if (!data) {
    return (
      <div className="text-center">Please start editing your Home document to see the preview!</div>
    );
  }

  return <PageTemplate data={data} encodeDataAttribute={encodeDataAttribute} />;
}
