import { defineType, defineField, defineArrayMember } from 'sanity';

export default defineType({
  name: 'benefitsGrid',
  title: 'Benefits Grid',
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
