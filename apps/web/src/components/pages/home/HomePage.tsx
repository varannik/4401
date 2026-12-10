import React from 'react';
import type { EncodeDataAttributeCallback } from '@sanity/react-loader/rsc';
import type { SanityHomePage } from '@/types/sanity-payloads';
import PageModule from '@/components/modules/page-module';

type Props = {
  data: SanityHomePage;
  encodeDataAttribute?: EncodeDataAttributeCallback;
};

function HomePage({ data }: Props) {
  return <>{data.modules?.map((module) => <PageModule {...module} key={module._key} />)}</>;
}

export default HomePage;
