import { defineType, defineArrayMember } from 'sanity';

export const timelineCard = defineType({
  name: 'timelineCard',
  title: 'Timeline Card',
  type: 'object',
  fields: [
    {
      name: 'date',
      title: 'Date',
      type: 'datetime',
    },
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Image',
      type: 'imageWithAltText',
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
    prepare(props) {
      return {
        subtitle: 'Timeline Card',
        ...props,
      };
    },
  },
});

export default defineType({
  name: 'timelineSlider',
  title: 'Timeline Slider',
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
      name: 'items',
      title: 'Items',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'timelineCard',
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
        subtitle: 'Timeline Slider',
        ...props,
      };
    },
  },
});
