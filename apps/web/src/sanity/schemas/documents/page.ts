import { DocumentIcon } from '@sanity/icons';
import { defineField, defineType } from 'sanity';
import { isUniqueOtherThanLanguage } from '@/sanity/plugins/isUniqueOtherThanLanguage';

export default defineType({
  type: 'document',
  name: 'page',
  title: 'Page',
  icon: DocumentIcon,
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
      name: 'modules',
      title: 'Page modules',
      type: 'pageModules',
      group: 'content',
    }),
  ],
  preview: {
    select: {
      title: 'title',
    },
  },
});
