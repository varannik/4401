import type { Image, PortableTextBlock } from '@sanity/types';
import { type ButtonProps } from '@repo/ui/button';

export type UiColor =
  | 'olivine'
  | 'canyon'
  | 'sand'
  | 'shale'
  | 'calcite'
  | 'rock'
  | 'earth'
  | 'off-white'
  | 'serpentine';

export type SanityPageReference = {
  _type: 'post' | 'modularPage';
  _id: string;
  slug?: string;
};

export type SanityPageLink = {
  _key: string;
  _type: 'pageLink';
  linkText?: string;
  page: SanityPageReference;
};

export type SanityLocaleString = {
  _type: 'localeString';
  en: string;
  ar?: string;
};
export type SanityLocaleText = {
  _type: 'localeText';
  en: string;
  ar?: string;
};
export type SanityLocalePt = {
  _type: 'localeString';
  en: PortableTextBlock[];
  ar?: PortableTextBlock[];
};

export type SanityTranslatedPageLink = {
  _key: string;
  _type: 'translatedPageLink';
  linkText: SanityLocaleString;
  page: SanityPageReference;
};

export type SanityExternalLink = {
  _key: string;
  _type: 'externalLink';
  linkText: string;
  url: string;
};

export type SanityTranslatedExternalLink = {
  _key: string;
  _type: 'translatedExternalLink';
  linkText: SanityLocaleString;
  url: string;
};

export type SanityCTA = {
  _key?: string;
  linkText: string;
  linkType: 'internal' | 'external';
  variant?: ButtonProps['style'];
  internalLink?: SanityPageLink;
  externalLink?: SanityExternalLink;
};

export type SanityImageWithAlt = Image & {
  _key?: string;
  alt: string;
  url: string;
  extension: 'jpg' | 'jpeg' | 'png' | 'webp' | 'gif' | 'svg';
};

export interface SanitySeo {
  metaTitle?: string;
  keywords?: string[];
  metaDescription?: string;
  shareGraphic?: Image;
}

export type SanityImageTextItem = {
  _key: string;
  _type: 'imageTextItem';
  image: SanityImageWithAlt;
  imagePosition: 'left' | 'right';
  bgColor: UiColor;
  text: PortableTextBlock[];
};

export type SanityPageBanner = {
  _type: 'pageBanner';
  _key: string;
  title: string;
  subtitle: string;
  image: SanityImageWithAlt;
  showScrollPrompt?: boolean;
};

export type SanityCTABanner = {
  _type: 'ctaBanner';
  _key: string;
  title: string;
  description: string;
  cta?: SanityPageLink;
  image: SanityImageWithAlt;
  alignment: 'left' | 'right';
  borderTopColor: UiColor;
  borderBottomColor: UiColor;
};

export type SanityImageTextGroup = {
  _type: 'imageTextGroup';
  _key: string;
  items: SanityImageTextItem[];
  triangleTop?: boolean;
};

export type SanityGridCard = {
  _key: string;
  title: string;
  description: string;
  image: SanityImageWithAlt;
  cta: SanityCTA;
};

export type SanityCardGrid = {
  _type: 'cardGrid';
  _key: string;
  title: string;
  cards?: SanityGridCard[];
};

export type SanityLogoGrid = {
  _type: 'logoGrid';
  _key: string;
  title: string;
  description?: string;
  logos: SanityImageWithAlt[];
};

export type SanityTimelineCard = {
  _type: 'timelineCard';
  _key: string;
  date: string;
  title: string;
  image: SanityImageWithAlt;
};

export type SanityTimelineSlider = {
  _type: 'timelineSlider';
  _key: string;
  title: string;
  description?: string;
  items: SanityTimelineCard[];
};

export type SanityBio = {
  _type: 'bio';
  _key: string;
  image: SanityImageWithAlt;
  name: string;
  position: string;
  bio: PortableTextBlock[];
  linkedin?: string;
};

export type SanityBioGrid = {
  _type: 'bioGrid';
  _key: string;
  title: string;
  description?: string;
  bios: SanityBio[];
};
export type SanityContactForm = {
  _type: 'contactForm';
  _key: string;
  title: string;
  description: string;
};

export type SanityFormsIOEmbed = {
  _type: 'formIOEmbed';
  _key: string;
  title: string;
  description: string;
  appId: number;
  formId: number;
  embedPathId: number;
};

export type SanityOfficeLocations = {
  _type: 'officeLocations';
  _key: string;
  title: string;
  locations: {
    title: string;
    address: PortableTextBlock[];
    _key: string;
    location: {
      lat: number;
      lng: number;
    };
    bgColor: UiColor;
  }[];
};

export type SanityIntroGrid = {
  _type: 'introGrid';
  _key: string;
  imageText: SanityImageTextItem;
  textLeft: PortableTextBlock[];
  textRight: PortableTextBlock[];
};

export type SanityAnimationSlide = {
  _key: string;
  _type: 'animationSlide';
  title: string;
  description: PortableTextBlock[];
  animation: {
    url: string;
  };
};

export type SanityAnimationBlock = {
  _type: 'animationBlock';
  _key: string;
  items: SanityAnimationSlide[];
};

export type SanityTextBlock = {
  _type: 'textBlock';
  _key: string;
  title: string;
  text: PortableTextBlock[];
  textTwoColumn?: PortableTextBlock[];
  variant?: 'singleColumn' | 'twoColumn';
};

export type SanityTextGrid = {
  _type: 'textGrid';
  _key: string;
  title: string;
  items: {
    _key: string;
    title: string;
    description: string;
  }[];
};

export type SanityBenefitGrid = {
  _type: 'benefitsGrid';
  _key: string;
  title: string;
  items: {
    _key: string;
    title: string;
    description: string;
    image: SanityImageWithAlt;
  }[];
};

export type SanityImageCarousel = {
  _type: 'imageCarousel';
  _key: string;
  title: string;
  items: SanityImageWithAlt[];
};

export type SanityPageModule =
  | SanityOfficeLocations
  | SanityContactForm
  | SanityBioGrid
  | SanityTimelineSlider
  | SanityLogoGrid
  | SanityCardGrid
  | SanityImageTextGroup
  | SanityImageTextItem
  | SanityCTABanner
  | SanityPageBanner
  | SanityIntroGrid
  | SanityAnimationBlock
  | SanityFormsIOEmbed
  | SanityTextBlock
  | SanityTextGrid
  | SanityBenefitGrid
  | SanityImageCarousel;

export type SanityHomePage = {
  _type: 'homePage';
  _id: string;
  seo: SanitySeo;
  modules?: SanityPageModule[];
};

export type SanityPage = {
  _type: 'page';
  _id: string;
  slug: string;
  seo?: SanitySeo;
  modules?: SanityPageModule[];
};

export type SanityPost = {
  _type: 'post';
  _id: string;
  title: string;
  subtitle: string;
  postDate: string;
  slug: string;
  seo?: SanitySeo;
  featureImage: SanityImageWithAlt;
  post: PortableTextBlock[];
  previousPost?: { _id: string; title: string; slug: string };
  nextPost?: { _id: string; title: string; slug: string };
};

export type SanityCookieConsentQuery = {
  _type: 'cookieConsent';
  _id: string;
  consentModalTitle: SanityLocaleString;
  consentModalDescription: SanityLocaleText;
  acceptAllBtn: SanityLocaleString;
  rejectAllBtn: SanityLocaleString;
  showPreferencesBtn: SanityLocaleString;
  savePreferencesBtn: SanityLocaleString;
  preferencesModalTitle: SanityLocaleString;
  requiredCookiesTitle: SanityLocaleString;
  requiredCookiesDescription: SanityLocaleText;
  privacyPolicyLink: SanityTranslatedPageLink;
};

export type SanitySettingsQuery = {
  _type: 'settings';
  _id: string;
  mainNavigation: (
    | SanityPageLink
    | SanityExternalLink
    | SanityTranslatedPageLink
    | SanityTranslatedExternalLink
  )[];
  footerMenuLeft?: (
    | SanityPageLink
    | SanityExternalLink
    | SanityTranslatedPageLink
    | SanityTranslatedExternalLink
  )[];
  footerMenuRight?: (
    | SanityPageLink
    | SanityExternalLink
    | SanityTranslatedPageLink
    | SanityTranslatedExternalLink
  )[];
  privacyPolicyLink?: SanityTranslatedPageLink;
  twitterUrl?: SanityLocaleString;
  instagramUrl?: SanityLocaleString;
  linkedinUrl?: SanityLocaleString;
};

export type SanityBlogPostListItem = {
  _key: string;
  _type: 'post' | 'resourceDownload';
  title: string;
  subtitle: string;
  slug?: string;
  download?: string;
  postDate: string;
  thumbnail: SanityImageWithAlt;
  category?: {
    title: string;
    slug: string;
  };
};

export type SanityFeaturedPostListItem = {
  _key: string;
  _type: 'post' | 'resourceDownload';
  title: string;
  subtitle: string;
  slug?: string;
  download?: string;
  postDate: string;
  featureImage: SanityImageWithAlt;
  category?: {
    title: string;
    slug: string;
  };
};

export type SanityBlogPortalQuery = {
  postCount: number;
  categories: {
    _id: string;
    title: string;
    slug: string;
  }[];
  portal: {
    _id: string;
    title: string;
    subtitle: string;
    seo?: SanitySeo;
    featuredPosts?: SanityFeaturedPostListItem[];
  };
};

export type GlobalSEOPayload = {
  globalSeo?: SanitySeo;
};
