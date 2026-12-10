import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'introGrid',
  title: 'Intro Grid',
  type: 'object',
  fields: [
    defineField({
      name: 'imageText',
      type: 'imageTextItem',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'textLeft',
      title: 'Text Left',
      type: 'portableText',
      validation: (Rule) => Rule.required(),
    }),
    defineField({
      name: 'textRight',
      title: 'Text Left',
      type: 'portableText',
      validation: (Rule) => Rule.required(),
    }),
  ],
  preview: {
    select: {
      media: 'imageText.image',
    },
    prepare(props) {
      return {
        title: 'Intro Grid',
        ...props,
      };
    },
  },
});
