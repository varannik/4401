import { defineType } from 'sanity';

export default defineType({
  name: 'imageTextItem',
  title: 'Image Text Item',
  type: 'object',
  fields: [
    {
      name: 'image',
      type: 'imageWithAltText',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'text',
      type: 'portableText',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'imagePosition',
      type: 'string',
      title: 'Image Position',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
        ],
        layout: 'radio',
      },
    },
    {
      name: 'bgColor',
      type: 'colorSelect',
      title: 'Background Color',
    },
  ],
  preview: {
    select: {
      media: 'image',
    },
    prepare(props) {
      return {
        title: 'Image Text Item',
        ...props,
      };
    },
  },
});
