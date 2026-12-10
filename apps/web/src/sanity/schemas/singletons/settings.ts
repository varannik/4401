import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'settings',
  title: 'Settings',
  type: 'document',
  // Uncomment below to have edits publish automatically as you type
  // liveEdit: true,
  fields: [
    defineField({
      name: 'mainNavigation',
      title: 'Main navigation',
      description: 'Links displayed on the header of your site.',
      type: 'array',
      of: [
        {
          type: 'pageLink',
        },
        {
          type: 'translatedPageLink',
        },
        {
          type: 'translatedExternalLink',
        },
        {
          type: 'externalLink',
        },
      ],
    }),
    defineField({
      name: 'footerMenuLeft',
      title: 'Footer Menu Left',
      description: 'Links displayed on the left side of the footer.',
      type: 'array',
      of: [
        {
          type: 'pageLink',
        },
        {
          type: 'translatedPageLink',
        },
        {
          type: 'translatedExternalLink',
        },
        {
          type: 'externalLink',
        },
      ],
    }),
    defineField({
      name: 'footerMenuRight',
      title: 'Footer Menu Right',
      description: 'Links displayed on the right side of the footer.',
      type: 'array',
      of: [
        {
          type: 'pageLink',
        },
        {
          type: 'translatedPageLink',
        },
        {
          type: 'translatedExternalLink',
        },
        {
          type: 'externalLink',
        },
      ],
    }),
    defineField({
      name: 'globalSeo',
      type: 'seo',
      description: 'Set some global SEO defaults for the site',
    }),
    defineField({
      name: 'privacyPolicyLink',
      type: 'translatedPageLink',
    }),

    defineField({
      name: 'twitterUrl',
      type: 'localeUrl',
    }),
    defineField({
      name: 'instagramUrl',
      type: 'localeUrl',
    }),
    defineField({
      name: 'linkedinUrl',
      type: 'localeUrl',
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Menu Items',
      };
    },
  },
});
