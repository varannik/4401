import { defineType } from 'sanity';

export default defineType({
  name: 'logoGrid',
  title: 'Logo Grid',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'description',
      title: 'Description',
      type: 'string',
    },
    {
      name: 'logos',
      title: 'Logos',
      type: 'array',
      of: [
        {
          type: 'imageWithAltText',
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare(props) {
      return {
        subtitle: 'Logo Grid',
        ...props,
      };
    },
  },
});
