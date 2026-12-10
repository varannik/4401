import { defineType, defineField, defineArrayMember } from '@sanity/types';
import { HomeIcon } from '@sanity/icons';

export default defineType({
  name: 'blogPortal',
  type: 'document',
  title: 'Blog Portal',
  icon: HomeIcon,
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
      name: 'title',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'subtitle',
      type: 'string',
      group: 'content',
    }),
    defineField({
      name: 'featuredPosts',
      title: 'Featured Posts',
      type: 'array',
      group: 'content',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [{ type: 'post' }, { type: 'resourceDownload' }],
        }),
      ],
    }),
  ],
  preview: {
    prepare() {
      return {
        title: 'Blog Portal',
      };
    },
  },
});
