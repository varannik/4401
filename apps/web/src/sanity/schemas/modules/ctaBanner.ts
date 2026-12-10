import { defineType } from 'sanity';

export default defineType({
  name: 'ctaBanner',
  title: 'CTA Banner',
  type: 'object',
  initialValue: {
    alignment: 'left',
  },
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
      name: 'alignment',
      title: 'Alignment',
      type: 'string',
      options: {
        list: [
          { title: 'Left', value: 'left' },
          { title: 'Right', value: 'right' },
          { title: 'Center', value: 'center' },
        ],
      },
    },
    {
      name: 'borderTopColor',
      type: 'colorSelect',
    },
    {
      name: 'borderBottomColor',
      type: 'colorSelect',
    },
    {
      name: 'cta',
      title: 'CTA',
      type: 'pageLink',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'imageWithAltText',
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
    prepare(props) {
      return {
        subtitle: 'CTA Banner',
        ...props,
      };
    },
  },
});
