/**
 * This config is used to set up Sanity Studio that's mounted on the `app/studio/[[...index]]/Studio.tsx` route
 */

import { visionTool } from '@sanity/vision';
import { defineConfig } from 'sanity';
import { presentationTool } from 'sanity/presentation';
import { documentInternationalization } from '@sanity/document-internationalization';
import { media } from 'sanity-plugin-media';
import { structureTool } from 'sanity/structure';
import { unsplashImageAsset } from 'sanity-plugin-asset-source-unsplash';
import { apiVersion, dataset, projectId, studioUrl } from '@/sanity/lib/api';
import { locate } from '@/sanity/plugins/locate';
import { pageStructure, singletonPlugin } from '@/sanity/plugins/settings';
import page from '@/sanity/schemas/documents/page';
import home from '@/sanity/schemas/singletons/home';
import blogPortal from '@/sanity/schemas/singletons/blogPortal';
import settings from '@/sanity/schemas/singletons/settings';
import pageLink from '@/sanity/schemas/organisms/pageLink';
import externalLink from '@/sanity/schemas/organisms/externalLink';
import imageWithAltText from '@/sanity/schemas/organisms/imageWithAltText';
import pageModules from '@/sanity/schemas/modules/pageModules';
import pageBanner from '@/sanity/schemas/modules/pageBanner';
import portableText from '@/sanity/schemas/organisms/portableText';
import colorSelect from '@/sanity/schemas/organisms/colorSelect';
import imageTextGroup from '@/sanity/schemas/modules/imageTextGroup';
import imageTextItem from '@/sanity/schemas/modules/imageTextItem';
import card from '@/sanity/schemas/organisms/card';
import cardGrid from '@/sanity/schemas/modules/cardGrid';
import logoGrid from '@/sanity/schemas/modules/logoGrid';
import ctaBanner from '@/sanity/schemas/modules/ctaBanner';
import timelineSlider, { timelineCard } from '@/sanity/schemas/modules/timelineSlider';
import staffBio from '@/sanity/schemas/documents/staffBio';
import bioGrid from '@/sanity/schemas/modules/bioGrid';
import officeLocations, { officeLocation } from '@/sanity/schemas/modules/officeLocations';
import contactForm from '@/sanity/schemas/modules/contactForm';
import cta from '@/sanity/schemas/organisms/cta';
import seo from '@/sanity/schemas/organisms/seo';
import post from '@/sanity/schemas/documents/post';
import postCategory from '@/sanity/schemas/documents/postCategory';
import richPortableText from '@/sanity/schemas/organisms/richPortableText';
import video from '@/sanity/schemas/organisms/video';
import resourceDownload from '@/sanity/schemas/documents/resourceDownload';
import introGrid from '@/sanity/schemas/modules/introGrid';
import animationBlock, { animationSlide } from '@/sanity/schemas/modules/animationBlock';
import formIOEmbed from '@/sanity/schemas/modules/formIOEmbed';
import { localeString } from '@/sanity/schemas/organisms/localeString';
import translatedPageLink from '@/sanity/schemas/organisms/translatedPageLink';
import translatedExternalLink from '@/sanity/schemas/organisms/translatedExternalLink';
import { localePortableText } from '@/sanity/schemas/organisms/localePortableText';
import cookieConsent from '@/sanity/schemas/singletons/cookieConsent';
import { localeText } from '@/sanity/schemas/organisms/localeText';
import textBlock from '@/sanity/schemas/modules/textBlock';
import { localeUrl } from '@/sanity/schemas/organisms/localeUrl';
import textGrid from '@/sanity/schemas/modules/textGrid';
import benefitsGrid from '@/sanity/schemas/modules/benefitsGrid';
import imageCarousel from '@/sanity/schemas/modules/imageCarousel';

const title = '4401';

export default defineConfig({
  basePath: studioUrl,
  projectId: projectId || '',
  dataset: dataset || '',
  title,
  schema: {
    // If you want more content types, you can add them to this array
    types: [
      // Singletons
      home,
      settings,
      blogPortal,
      cookieConsent,
      // Documents,
      animationSlide,
      page,
      staffBio,
      bioGrid,
      // Organisms
      pageLink,
      externalLink,
      imageWithAltText,
      pageBanner,
      pageModules,
      portableText,
      colorSelect,
      imageTextGroup,
      imageTextItem,
      card,
      cardGrid,
      logoGrid,
      ctaBanner,
      timelineSlider,
      timelineCard,
      officeLocations,
      officeLocation,
      contactForm,
      cta,
      seo,
      post,
      postCategory,
      richPortableText,
      video,
      resourceDownload,
      introGrid,
      animationBlock,
      formIOEmbed,
      localeString,
      translatedPageLink,
      translatedExternalLink,
      localePortableText,
      localeText,
      textBlock,
      localeUrl,
      textGrid,
      benefitsGrid,
      imageCarousel,
    ],
  },
  plugins: [
    documentInternationalization({
      // Required configuration
      supportedLanguages: [
        { id: 'en', title: 'English' },
        { id: 'ar', title: 'Arabic' },
      ],
      schemaTypes: ['page', 'post', 'staffBio', 'resourceDownload', 'home', 'blogPortal'],
    }),
    structureTool({
      // @ts-expect-error -- TS doesn't know about the
      structure: pageStructure([home, settings, blogPortal, cookieConsent]),
    }),
    presentationTool({
      locate,
      previewUrl: {
        draftMode: {
          enable: '/api/draft',
        },
      },
    }),
    // Configures the global "new document" button, and document actions, to suit the Settings document singleton
    singletonPlugin([home.name, settings.name, blogPortal.name, cookieConsent.name]),
    // Add an image asset source for Unsplash
    unsplashImageAsset(),
    // Vision lets you query your content with GROQ in the studio
    // https://www.sanity.io/docs/the-vision-plugin
    visionTool({ defaultApiVersion: apiVersion }),
    media(),
  ],
});
