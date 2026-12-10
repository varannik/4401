import { groq } from 'next-sanity';

const pageReference = groq`
  _type,
  _id,
  _type == "post" => {
    "slug": slug.current
  },
  _type == "page" => {
    "slug": slug.current
  }
`;

const imageWithAlt = groq`
  ...,
  "extension": asset->extension,
  "url": asset->url,
  "alt": alt
`;

const video = groq`
  "mp4": mp4->url,
  link,
  title
`;

const cta = groq`
  variant,
  linkType,
  internalLink{
    linkText,
    page->{
      ${pageReference}
    }
  },
  externalLink{
    linkText,
    url
  },
`;

const ptContent = groq`
  ...,
  _type == "ctaSet" => {
    items[]{
      ${cta}
    },
  },
  _type == "inlineImage" => {
    image{
      ...,
      "extension": asset->extension,
      "url": asset->url,
      "alt": alt
    }
  },
  _type == "video" => {
    ${video}
  },
  _type == "divider" => {
    size
  }
`;

const imageTextItem = groq`
  image{
    ${imageWithAlt}
  },
  imagePosition,
  bgColor,
  text[]{
    ${ptContent}
  }
`;

const pageModules = groq`
  _key,
  _type,
  _type == "pageBanner" => {
    title,
    subtitle,
    image{
      ${imageWithAlt}
    },
    showScrollPrompt
  },
  _type == "introGrid" => {
    imageText{
      ${imageTextItem}
    },
    textLeft[]{
      ${ptContent}
    },
    textRight[]{
      ${ptContent}
    }
  },
  _type == "ctaBanner" => {
    title,
    description,
    alignment,
    borderTopColor,
    borderBottomColor,
    image{
      ${imageWithAlt}
    },
    cta{
      linkText,
      page->{
        ${pageReference}
      }
    }
  },
  _type == "imageTextGroup" => {
    items[]{
      ${imageTextItem}
    },
    triangleTop
  },
  _type == "imageTextItem" => {
    ${imageTextItem}
  },
  _type == "cardGrid" => {
    title,
    cards[]{
      title,
      description,
      image{
        ${imageWithAlt}
      },
    }
  },
  _type == "logoGrid" => {
    title,
    description,
    logos[]{
      _key,
      ${imageWithAlt}
    }
  },
  _type == "timelineSlider" => {
    title,
    description,
    items[]{
      _type,
      _type == "timelineCard" => {
        date,
        title,
        description,
        image {
          ${imageWithAlt}
        }
      }
    }
  },
  _type == "bioGrid" => {
    title,
    description,
    bios[]->{
      _key,
      name,
      position,
      linkedin,
      bio[]{
        ${ptContent}
      },
      image{
        ${imageWithAlt}
      }
    }
  },
  _type == "contactForm" => {
    title,
    description
  },
  _type == "formIOEmbed" => {
    title,
    description,
    appId,
    formId,
    embedPathId
  },
  _type == "officeLocations" => {
    title,
    description,
    locations[]{
      title,
      address,
      location,
      bgColor
    }
  },
  _type == "textBlock" => {
    title,
    variant,
    text[]{
      ${ptContent}
    },
    textTwoColumn[]{
      ${ptContent}
    }
  },
  _type == "textGrid" => {
    _type,
    title,
    items[]{
      _key,
      title,
      description,
    }
  },
  _type == "benefitsGrid" => {
    title,
    items[]{
      _key,
      title,
      description,
      image{
        ${imageWithAlt}
      }
    }
  },
  _type == "imageCarousel" => {
    title,
    items[]{
      ${imageWithAlt}
    }
  },
  _type == "animationBlock" => {
    title,
    items[]{
      _key,
      title,
      description[]{
        ${ptContent}
      },
      animation{
        "url": asset->url
      }
    }
  },
`;

const seoFields = groq`
 metaTitle,
 keywords,
 metaDescription,
 shareGraphic 
`;

export const homePageQuery = groq`
  *[_type == "home" && language == $language][0]{
    _id,
    title,
    seo{
      ${seoFields}
    },
    modules[]{
      ${pageModules}
    }
  }
`;

export const pagesBySlugQuery = groq`
  *[_type == "page" && slug.current == $slug && language == $language][0] {
    _id,
    title,
    "slug": slug.current,
    seo{
      ${seoFields}
    },
    modules[]{
      ${pageModules}
    }
  }
`;

export const postsBySlugQuery = groq`
  *[_type == "post" && slug.current == $slug && language == $language][0] {
    _id,
    title,
    subtitle,
    "slug": slug.current,
    seo{
      ${seoFields}
    },
    postDate, 
    featureImage{
      ${imageWithAlt}
    },
    post[]{
      ${ptContent}
    },
    "nextPost": *[_type == "post" && postDate > ^.postDate && language == $language] | order(postDate asc)[0] {
      _id,
      title,
      "slug": slug.current,
      postDate
    },
    "previousPost": *[_type == "post" && postDate < ^.postDate && language == $language] | order(postDate asc)[0] {
      _id,
      title,
      "slug": slug.current,
      postDate
    },
  }
`;

export const blogPortalQuery = groq`{
  "postCount": count(*[_type in ["post", "resourceDownload"] && !defined($categorySlug) && language == $language || defined($categorySlug) && category->slug.current == $categorySlug && language == $language]),
  "categories": *[_type == "postCategory" && count(*[_type in ["post", "resourceDownload"] && references(categories, ^._id)]) > 0] {
    _id,
    title,
    "slug": slug.current
  },
  "portal": *[_type == "blogPortal" && language == $language][0]{
      _id,
      title,
      subtitle,
      seo{
        ${seoFields}
      },
      featuredPosts[]->{
        _id,
        _type,
        title,
        subtitle,
        postDate,
        category->{
          title,
          "slug": slug.current
        },
        featureImage{
          ${imageWithAlt}
        },
        _type == "post" => {
          "slug": slug.current,
        },
        _type == "resourceDownload" => {
          "download": download.asset->url,
        }
      }
    }
  }
`;

export const postsQuery = groq`
   *[_type in ["post", "resourceDownload"] && !defined($categorySlug) && language == $language || defined($categorySlug) && category->slug.current == $categorySlug && language == $language] | order(postDate desc)[$offset...$offset + $pageSize - 1]{
    _id,
    _type,
    title,
    subtitle,
    postDate,
    thumbnail{
      ${imageWithAlt}
    },
    category->{
      title,
      "slug": slug.current
    },
    _type == "post" => {
      "slug": slug.current,
    },
    _type == "resourceDownload" => {
      "download": download.asset->url,
    }
  }
`;

export const globalSeoQuery = groq`*[_type == "settings"][0]{
  globalSeo{
    ${seoFields}
  }
}`;

export const cookieConsentQuery = groq`*[_type == "cookieConsent"][0]{
  consentModalTitle,
  consentModalTitle,
  consentModalDescription,
  acceptAllBtn,
  rejectAllBtn,
  showPreferencesBtn,
  savePreferencesBtn,
  preferencesModalTitle,
  requiredCookiesTitle,
  requiredCookiesDescription,
  privacyPolicyLink{
    linkText,
    page->{
      ${pageReference}
    }
  }
}`;

export const settingsQuery = groq`
  *[_type == "settings"][0]{
    mainNavigation[]{
      _type,
      _type == "pageLink" => {
        linkText,
        page->{
          ${pageReference}
        }
      },
      _type == "externalLink" => {
        linkText,
        url
      },
      _type == "translatedPageLink" => {
        linkText,
        page->{
          ${pageReference}
        }
      },
      _type == "translatedExternalLink" => {
        linkText,
        page->{
          ${pageReference}
        }
      }
    },
    footerMenuLeft[]{
      _type,
      linkText,
      _type == "pageLink" => {
        page->{
          ${pageReference}
        }
      },
      _type == "externalLink" => {
        url
      },
      _type == "translatedPageLink" => {
        linkText,
        page->{
          ${pageReference}
        }
      },
      _type == "translatedExternalLink" => {
        linkText,
        url
      }
    },
    footerMenuRight[]{
      _type,
      linkText,
      _type == "pageLink" => {
        page->{
          ${pageReference}
        }
      },
      _type == "externalLink" => {
        url
      },
      _type == "translatedPageLink" => {
        linkText,
        page->{
          ${pageReference}
        }
      },
      _type == "translatedExternalLink" => {
        linkText,
        url
      }
    },
    privacyPolicyLink{
      linkText,
      page->{
        ${pageReference}
      }
    },
    twitterUrl,
    instagramUrl,
    linkedinUrl,
  }
`;
