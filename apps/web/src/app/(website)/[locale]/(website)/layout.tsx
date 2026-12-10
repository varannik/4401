import { Suspense } from 'react';
import type { ReactNode } from 'react';
import { Poppins, Tajawal } from 'next/font/google';
import './globals.css';
import '@repo/ui/styles.css';
import { type Viewport, type Metadata } from 'next';
import dynamic from 'next/dynamic';
import { draftMode } from 'next/headers';
import Footer from '@/components/organisms/footer';
import { loadGlobalSEO } from '@/sanity/loader/loadQuery';
import { urlForOpenGraphImage } from '@/sanity/lib/utils';
import CookieConsent from '@/components/organisms/cookie-consent';

const poppins = Poppins({ subsets: ['latin'], weight: ['600', '500', '400'] });
const tajawal = Tajawal({ subsets: ['latin'], weight: ['700', '400'] });

const LiveVisualEditing = dynamic(() => import('@/sanity/loader/LiveVisualEditing'));

export async function generateMetadata(): Promise<Metadata> {
  const { data } = await loadGlobalSEO();

  const ogImage = urlForOpenGraphImage(data.globalSeo?.shareGraphic);
  return {
    metadataBase: new URL('https://4401.earth'),
    title: {
      template: `%s | ${data.globalSeo?.metaTitle}`,
      default: data.globalSeo?.metaTitle || '4401',
    },
    description: data.globalSeo?.metaDescription,
    openGraph: {
      images: ogImage ? [ogImage] : [],
    },
  };
}

export const viewport: Viewport = {
  themeColor: '#000',
};

export default async function IndexRoute({
  children,
  params,
}: {
  children: ReactNode;
  params: Promise<{
    locale: string;
  }>;
}) {
  const { locale } = await params;
  const isDraftMode = (await draftMode()).isEnabled;

  return (
    <main className={locale === 'ar' ? `${tajawal.className} text-right` : poppins.className}>
      <div className="flex min-h-screen flex-col">
        <Suspense>{children}</Suspense>
      </div>
      <Suspense>
        <Footer />
      </Suspense>
      <CookieConsent />
      {isDraftMode ? <LiveVisualEditing /> : null}
    </main>
  );
}
