import { defineArrayMember, defineField } from 'sanity';

export default defineField({
  name: 'portableText',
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
  ],
});
