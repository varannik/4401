import { defineType, defineField } from 'sanity';

export const animationSlide = defineType({
  name: 'animationSlide',
  title: 'Animation Slide',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'description',
      title: 'Description',
      type: 'portableText',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'animation',
      title: 'Animation',
      type: 'file',
      validation: (Rule) => Rule.required(),
    },
  ],
});

export default defineType({
  name: 'animationBlock',
  title: 'Animation Block',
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
      of: [{ type: 'animationSlide' }],
    }),
  ],
});
