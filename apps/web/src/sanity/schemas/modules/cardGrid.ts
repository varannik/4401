import { defineType, defineArrayMember } from 'sanity';

export default defineType({
  name: 'cardGrid',
  title: 'Card Grid',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'cards',
      title: 'Cards',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'card',
        }),
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare(props) {
      return {
        subtitle: 'Card Grid',
        ...props,
      };
    },
  },
});
