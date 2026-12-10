import dynamic from 'next/dynamic';
import type { Metadata, ResolvingMetadata } from 'next';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import PageTemplate from '@/components/pages/page/PageTemplate';
import { generateStaticSlugs } from '@/sanity/loader/generateStaticSlugs';
import { loadPage } from '@/sanity/loader/loadQuery';
import { urlForOpenGraphImage } from '@/sanity/lib/utils';

const PagePreview = dynamic(() => import('@/components/pages/page/PagePreview'));

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

export function generateStaticParams() {
  return generateStaticSlugs('page');
}

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug, locale } = await params;
  const { data } = await loadPage(slug, locale);
  const ogImage = urlForOpenGraphImage(data?.seo?.shareGraphic);

  return {
    title: data?.seo?.metaTitle,
    description: data?.seo?.metaDescription || (await parent).description,
    openGraph: {
      images: ogImage ? [ogImage] : (await parent).openGraph?.images,
    },
  };
}

export default async function PageSlugRoute({ params }: Props) {
  const resolvedParams = await params;
  const initial = await loadPage(resolvedParams.slug, resolvedParams.locale);

  if ((await draftMode()).isEnabled) {
    return <PagePreview initial={initial} params={resolvedParams} />;
  }

  if (!initial.data) {
    notFound();
  }

  return <PageTemplate data={initial.data} />;
}
