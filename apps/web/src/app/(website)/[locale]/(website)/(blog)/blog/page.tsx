import { Suspense } from 'react';
import type { Metadata, ResolvingMetadata } from 'next';
import { loadBlogPosts, loadBlogPortal } from '@/sanity/loader/loadQuery';
import PortalHeader from '@/components/pages/blog/PortalHeader';
import PostsList, { PostListSkeleton } from '@/components/pages/blog/PostsList';
import FeaturedPosts from '@/components/pages/blog/FeaturedPosts';
import { urlForOpenGraphImage } from '@/sanity/lib/utils';
import Pagination from './Pagination';
import CategoryNav from './CategoryNav';

const PER_PAGE = 10;

export async function generateMetadata(params: any, parent: ResolvingMetadata): Promise<Metadata> {
  const { data } = await loadBlogPortal();
  const ogImage = urlForOpenGraphImage(data.portal.seo?.shareGraphic);

  return {
    title: data.portal.seo?.metaTitle,
    description: data.portal.seo?.metaDescription || (await parent).description,
    openGraph: {
      images: ogImage ? [ogImage] : (await parent).openGraph?.images,
    },
    alternates: {
      canonical: '/blog',
    },
  };
}

export default async function Page({
  searchParams,
  params,
}: {
  params: Promise<{ locale: string }>;
  searchParams: Promise<{
    page?: string;
    category?: string;
  }>;
}) {
  const { locale } = await params;
  const { page, category: categoryParam } = await searchParams;
  const currentPage = Number(page) || 1;
  const category = categoryParam || '';
  const portal = await loadBlogPortal(category, locale);
  const posts = await loadBlogPosts((currentPage - 1) * PER_PAGE, PER_PAGE, category, locale);
  const totalPagesCount = Math.ceil(portal.data.postCount / PER_PAGE);
  const categories = portal.data.categories;

  return (
    <div>
      <PortalHeader subtitle={portal.data.portal.subtitle} title={portal.data.portal.title} />
      <FeaturedPosts posts={portal.data.portal.featuredPosts || []} />
      <div className="pt-16 lg:pt-24 pb-32 bg-off-white" id="posts">
        <CategoryNav categories={categories} />
        <Suspense fallback={<PostListSkeleton />} key={category + currentPage}>
          <PostsList posts={posts.data} />
        </Suspense>
        <Pagination totalPages={totalPagesCount} />
      </div>
    </div>
  );
}
