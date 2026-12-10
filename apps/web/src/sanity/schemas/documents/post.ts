import { BlockContentIcon } from '@sanity/icons';
import { defineType, defineField } from 'sanity';
import { isUniqueOtherThanLanguage } from '@/sanity/plugins/isUniqueOtherThanLanguage';

export default defineType({
  name: 'post',
  type: 'document',
  icon: BlockContentIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      // should match 'languageField' plugin configuration setting, if customized
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
    }),
    defineField({
      name: 'seo',
      type: 'seo',
      group: 'seo',
    }),
    defineField({
      type: 'string',
      name: 'title',
      title: 'Title',
      validation: (rule) => rule.required(),
      group: 'content',
    }),
    defineField({
      type: 'string',
      name: 'subtitle',
      title: 'Subtitle',
      validation: (rule) => rule.required(),
      group: 'content',
    }),
    defineField({
      type: 'slug',
      name: 'slug',
      title: 'Slug',
      options: {
        source: 'title',
        isUnique: isUniqueOtherThanLanguage,
      },
      validation: (rule) => rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'postDate',
      type: 'date',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'category',
      type: 'reference',
      to: [{ type: 'postCategory' }],
      group: 'content',
    }),
    defineField({
      name: 'thumbnail',
      type: 'imageWithAltText',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'featureImage',
      type: 'imageWithAltText',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
    defineField({
      name: 'post',
      type: 'richPortableText',
      validation: (Rule) => Rule.required(),
      group: 'content',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
});
