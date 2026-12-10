import 'server-only';

import * as queryStore from '@sanity/react-loader';
import { draftMode } from 'next/headers';
import { client } from '@/sanity/lib/client';
import {
  homePageQuery,
  pagesBySlugQuery,
  settingsQuery,
  postsBySlugQuery,
  postsQuery,
  blogPortalQuery,
  globalSeoQuery,
  cookieConsentQuery,
} from '@/sanity/lib/queries';
import { token } from '@/sanity/lib/token';
import { isPreviewDeployment } from '@/lib/deployment';
import type {
  SanityHomePage,
  SanitySettingsQuery,
  SanityPage,
  SanityPost,
  SanityBlogPostListItem,
  SanityBlogPortalQuery,
  GlobalSEOPayload,
  SanityCookieConsentQuery,
} from '@/types/sanity-payloads';

const serverClient = client.withConfig({
  token,
  // Enable stega on preview deployments, so content can be traced back to the Studio
  stega: isPreviewDeployment,
});

/**
 * Sets the server client for the query store, doing it here ensures that all data fetching in production
 * happens on the server and not on the client.
 * Live mode in `sanity/presentation` still works, as it uses the `useLiveMode` hook to update `useQuery` instances with
 * live draft content using `postMessage`.
 */
queryStore.setServerClient(serverClient);

const usingCdn = serverClient.config().useCdn;
// Automatically handle draft mode
export const loadQuery = (async (query, params = {}, options = {}) => {
  const isDraftMode = (await draftMode()).isEnabled;
  const { perspective = isDraftMode ? 'previewDrafts' : 'published' } = options;
  // Don't cache by default
  // eslint-disable-next-line no-undef -- no types
  let revalidate: NextFetchRequestConfig['revalidate'] = 0;
  // If `next.tags` is set, and we're not using the CDN, then it's safe to cache
  if (!usingCdn && Array.isArray(options.next?.tags)) {
    revalidate = false;
  } else if (usingCdn) {
    revalidate = 60;
  }
  return queryStore.loadQuery(query, params, {
    ...options,
    next: {
      revalidate,
      ...(options.next || {}),
    },
    perspective,
    // Enable stega if in Draft Mode, to enable overlays when outside Sanity Studio
    stega: isDraftMode,
  });
}) satisfies typeof queryStore.loadQuery;

/**
 * Loaders that are used in more than one place are declared here, otherwise they're colocated with the component
 */

export function loadCookieConsent() {
  return loadQuery<SanityCookieConsentQuery>(
    cookieConsentQuery,
    {},
    { next: { tags: ['cookieConsent'] } }
  );
}

export function loadSettings() {
  return loadQuery<SanitySettingsQuery>(
    settingsQuery,
    {},
    { next: { tags: ['settings', 'home', 'page', 'blogPortal', 'post'] } }
  );
}

export function loadHomePage(locale: string) {
  return loadQuery<SanityHomePage | null>(
    homePageQuery,
    { language: locale || 'en' },
    { next: { tags: ['home', 'staffBio'] } }
  );
}

export function loadPage(slug: string, locale: string) {
  return loadQuery<SanityPage | null>(
    pagesBySlugQuery,
    { slug, language: locale },
    { next: { tags: [`page:${slug}`, 'staffBio'] } }
  );
}

export function loadPost(slug: string, locale: string) {
  return loadQuery<SanityPost | null>(
    postsBySlugQuery,
    { slug, language: locale },
    { next: { tags: [`post:${slug}`] } }
  );
}

export function loadBlogPosts(
  offset: number,
  pageSize: number,
  category?: string,
  locale?: string
) {
  return loadQuery<SanityBlogPostListItem[]>(
    postsQuery,
    {
      offset,
      pageSize,
      categorySlug: category || null,
      language: locale || 'en',
    },
    { next: { tags: ['blogPortal', 'post', 'postCategory'] } }
  );
}

export function loadBlogPortal(category?: string, locale?: string) {
  return loadQuery<SanityBlogPortalQuery>(
    blogPortalQuery,
    {
      categorySlug: category || null,
      language: locale || 'en',
    },
    { next: { tags: ['blogPortal', 'post', 'postCategory'] } }
  );
}

export function loadGlobalSEO() {
  return loadQuery<GlobalSEOPayload>(globalSeoQuery, {}, { next: { tags: ['globalSEO'] } });
}
