import { defineType, defineField, defineArrayMember } from 'sanity';

export default defineType({
  name: 'textGrid',
  title: 'Text Grid',
  type: 'object',
  fields: [
    defineField({
      name: 'title',
      title: 'Title',
      type: 'string',
    }),
    defineField({
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'card',
        }),
      ],
    }),
  ],
});
