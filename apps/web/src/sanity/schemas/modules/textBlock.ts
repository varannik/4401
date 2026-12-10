import { defineType } from 'sanity';

export default defineType({
  name: 'textBlock',
  title: 'Text Block',
  type: 'object',
  initialValue: {
    variant: 'singleColumn',
  },
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'text',
      title: 'Text',
      type: 'portableText',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'textTwoColumn',
      title: 'Text Two Column',
      type: 'portableText',
      hidden: ({ parent }: { parent: { variant?: string | null } }) =>
        parent.variant !== 'twoColumn',
    },
    {
      name: 'variant',
      title: 'Variant',
      type: 'string',
      options: {
        list: [
          { title: 'Single Column', value: 'singleColumn' },
          { title: 'Two Column', value: 'twoColumn' },
        ],
      },
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare(props) {
      return {
        subtitle: 'Text Block',
        ...props,
      };
    },
  },
});
