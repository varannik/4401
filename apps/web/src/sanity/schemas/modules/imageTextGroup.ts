import { defineType } from 'sanity';

export default defineType({
  name: 'imageTextGroup',
  title: 'Image Text Group',
  type: 'object',
  fields: [
    {
      name: 'items',
      type: 'array',
      title: 'Image Text Items',
      of: [
        {
          type: 'imageTextItem',
        },
      ],
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'triangleTop',
      title: 'Triangle Top',
      type: 'boolean',
      description: 'Add a triangle to the top of the section',
    },
  ],
  preview: {
    select: {
      media: 'items.0.image',
    },
    prepare(props) {
      return {
        title: 'Image Text Group',
        ...props,
      };
    },
  },
});
