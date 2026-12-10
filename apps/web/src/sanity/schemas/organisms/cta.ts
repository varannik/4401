import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'cta',
  title: 'Call to Action',
  type: 'object',
  initialValue: {
    linkType: 'internal',
    variant: 'solidHigh',
  },
  fields: [
    defineField({
      name: 'linkType',
      title: 'Link Type',
      type: 'string',
      options: {
        list: [
          {
            title: 'Internal link',
            value: 'internal',
          },
          {
            value: 'external',
            title: 'External Link',
          },
        ],
      },
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'internalLink',
      type: 'pageLink',
      hidden: ({ parent }) => parent?.linkType !== 'internal',
    }),
    defineField({
      name: 'externalLink',
      type: 'externalLink',
      hidden: ({ parent }) => parent?.linkType !== 'external',
    }),
    defineField({
      name: 'variant',
      type: 'string',
      options: {
        list: [
          {
            title: 'Solid High',
            value: 'solidHigh',
          },
          {
            title: 'Solid Medium',
            value: 'solidMedium',
          },
          {
            title: 'Solid Low',
            value: 'solidLow',
          },
          {
            title: 'Ghost',
            value: 'ghost',
          },
          {
            title: 'Text Link',
            value: 'typeStyle',
          },
          {
            title: 'Text Link Reversed',
            value: 'typeStyleReversed',
          },
        ],
      },
    }),
  ],
});
