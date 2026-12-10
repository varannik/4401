import React from 'react';
import type { SanityCTA } from '@/types/sanity-payloads';
import CallToAction from './call-to-action';

type Props = {
  items: SanityCTA[];
};

function CallToActionSet({ items }: Props) {
  return (
    <div>
      {items.map((item) => (
        <CallToAction key={item._key} {...item} />
      ))}
    </div>
  );
}

export default CallToActionSet;
