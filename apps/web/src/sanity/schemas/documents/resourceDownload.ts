import { defineType, defineField } from 'sanity';
import { DocumentPdfIcon } from '@sanity/icons';

export default defineType({
  name: 'resourceDownload',
  type: 'document',
  icon: DocumentPdfIcon,
  groups: [
    { name: 'content', title: 'Content', default: true },
    { name: 'seo', title: 'SEO' },
  ],
  fields: [
    defineField({
      name: 'language',
      type: 'string',
      readOnly: true,
      hidden: true,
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
      name: 'download',
      type: 'file',
      title: 'Download',
      validation: (rule) => rule.required(),
      group: 'content',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
});
