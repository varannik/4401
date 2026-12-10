import React from 'react';
import type { EncodeDataAttributeCallback } from '@sanity/react-loader/rsc';
import type { SanityPage } from '@/types/sanity-payloads';
import PageModule from '@/components/modules/page-module';

type Props = {
  data: SanityPage;
  encodeDataAttribute?: EncodeDataAttributeCallback;
};

function PageTemplate({ data }: Props) {
  return <>{data.modules?.map((module) => <PageModule {...module} key={module._key} />)}</>;
}

export default PageTemplate;
