'use client';

import { type QueryResponseInitial } from '@sanity/react-loader/rsc';
import { homePageQuery } from '@/sanity/lib/queries';
import { useQuery } from '@/sanity/loader/useQuery';
import type { SanityHomePage } from '@/types/sanity-payloads';
import HomePage from './HomePage';

type Props = {
  params: { locale: string };
  initial: QueryResponseInitial<SanityHomePage | null>;
};

export default function HomePagePreview(props: Props) {
  const { initial, params } = props;
  const { data, encodeDataAttribute } = useQuery<SanityHomePage | null>(
    homePageQuery,
    { language: params.locale },
    { initial }
  );

  if (!data) {
    return (
      <div className="text-center">Please start editing your Home document to see the preview!</div>
    );
  }

  return <HomePage data={data} encodeDataAttribute={encodeDataAttribute} />;
}
