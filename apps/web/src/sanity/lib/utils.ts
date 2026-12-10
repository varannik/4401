import createImageUrlBuilder from '@sanity/image-url';
import { vercelStegaSplit } from '@vercel/stega';
import type { Image } from 'sanity';
import { dataset, projectId } from '@/sanity/lib/api';

const imageBuilder = createImageUrlBuilder({
  projectId: projectId || '',
  dataset: dataset || '',
});

export const urlForImage = (source: Image | undefined) => {
  // Ensure that source image contains a valid reference
  if (!source?.asset?._ref) {
    return undefined;
  }

  return imageBuilder.image(source).auto('format').fit('max');
};

export function urlForOpenGraphImage(image: Image | undefined) {
  return urlForImage(image)?.width(1200).height(627).fit('crop').url();
}

export function resolveHref(documentType?: string, slug?: string): string | null {
  switch (documentType) {
    case 'home':
      return '/';
    case 'page':
      return slug ? `/${slug}` : null;
    case 'post':
      return slug ? `/blog/${slug}` : null;
    case 'blogPortal':
      return '/blog';
    default:
      // eslint-disable-next-line no-console -- need
      console.warn('Invalid document type:', documentType);
      return null;
  }
}

export function cleanString<T extends string>(value: T): T {
  const { cleaned } = vercelStegaSplit(value);
  return cleaned as T;
}
