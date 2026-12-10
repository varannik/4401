import type { Metadata, ResolvingMetadata } from 'next';
import dynamic from 'next/dynamic';
import { draftMode } from 'next/headers';
import React from 'react';
import { notFound } from 'next/navigation';
import HomePage from '@/components/pages/home/HomePage';
import { urlForOpenGraphImage } from '@/sanity/lib/utils';
import { loadHomePage } from '@/sanity/loader/loadQuery';

const HomePagePreview = dynamic(() => import('@/components/pages/home/HomePagePreview'));

type Props = {
  params: Promise<{ locale: string }>;
};

export async function generateMetadata(
  { params }: Props,
  parent: ResolvingMetadata
): Promise<Metadata> {
  const { locale } = await params;
  const { data } = await loadHomePage(locale);
  const ogImage = urlForOpenGraphImage(data?.seo.shareGraphic);

  return {
    title: data?.seo.metaTitle,
    description: data?.seo.metaDescription || (await parent).description,
    openGraph: {
      images: ogImage ? [ogImage] : (await parent).openGraph?.images,
    },
    alternates: {
      canonical: '/',
    },
  };
}

async function IndexRoute({ params }: Props) {
  const resolvedParams = await params;
  const initial = await loadHomePage(resolvedParams.locale);

  if ((await draftMode()).isEnabled) {
    return <HomePagePreview initial={initial} params={resolvedParams} />;
  }

  if (!initial.data) {
    return notFound();
  }

  return <HomePage data={initial.data} />;
}

export default IndexRoute;
