import { defineArrayMember, defineField } from 'sanity';

export default defineField({
  name: 'richPortableText',
  title: 'Portable Text',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'block',
    }),
    defineArrayMember({
      name: 'ctaSet',
      type: 'object',
      fields: [
        {
          name: 'items',
          type: 'array',
          of: [{ type: 'cta' }],
          validation: (Rule) => [
            Rule.required()
              .min(1)
              .max(2)
              .error('Required field with at least 1 and at most 2 entries.'),
            Rule.unique(),
          ],
        },
      ],
    }),
    defineArrayMember({
      type: 'object',
      name: 'inlineImage',
      fields: [
        defineField({
          name: 'image',
          type: 'imageWithAltText',
        }),
      ],
    }),
    defineArrayMember({
      type: 'video',
    }),
    defineArrayMember({
      name: 'divider',
      type: 'object',
      initialValue: {
        size: 'default',
      },
      fields: [
        {
          name: 'size',
          type: 'string',
          options: {
            list: [
              { title: 'Default', value: 'default' },
              { title: 'Medium', value: 'medium' },
              { title: 'Large', value: 'large' },
            ],
          },
        },
      ],
    }),
  ],
});
