import type { Metadata, ResolvingMetadata } from 'next';
import dynamic from 'next/dynamic';
import { draftMode } from 'next/headers';
import { notFound } from 'next/navigation';
import PostTemplate from '@/components/pages/post/PostTemplate';
import { generateStaticSlugs } from '@/sanity/loader/generateStaticSlugs';
import { loadPost } from '@/sanity/loader/loadQuery';
import { urlForOpenGraphImage } from '@/sanity/lib/utils';

const PostPreview = dynamic(() => import('@/components/pages/post/PostPreview'));

type Props = {
  params: Promise<{ slug: string; locale: string }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { slug, locale } = await params;
  const { data } = await loadPost(slug, locale);
  const ogImage = urlForOpenGraphImage(data?.seo?.shareGraphic);

  return {
    title: data?.seo?.metaTitle,
    description: data?.seo?.metaDescription || (await parent).description,
    openGraph: {
      images: ogImage ? [ogImage] : (await parent).openGraph?.images,
    },
  };
}

export function generateStaticParams() {
  return generateStaticSlugs('post');
}

export default async function PageSlugRoute({ params }: Props) {
  const resolvedParams = await params;
  const initial = await loadPost(resolvedParams.slug, resolvedParams.locale);

  if ((await draftMode()).isEnabled) {
    return <PostPreview initial={initial} params={resolvedParams} />;
  }

  if (!initial.data) {
    notFound();
  }

  return <PostTemplate data={initial.data} />;
}
