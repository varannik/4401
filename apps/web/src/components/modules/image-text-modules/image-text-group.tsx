import React from 'react';
import type { SanityImageTextGroup } from '@/types/sanity-payloads';
import ImageTextItem from './image-text-item';

function ImageTextGroup({ items, triangleTop = false }: SanityImageTextGroup) {
  return (
    <section>
      {items.map((item, index) => (
        <ImageTextItem
          isFirstChild={Boolean(triangleTop) && index === 0}
          isGroupItem
          key={item._key}
          {...item}
        />
      ))}
    </section>
  );
}

export default ImageTextGroup;
