import { defineType } from 'sanity';

export default defineType({
  name: 'pageBanner',
  title: 'Page Banner',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'subtitle',
      title: 'Subtitle',
      type: 'string',
    },
    {
      name: 'image',
      title: 'Banner Image',
      type: 'imageWithAltText',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'showScrollPrompt',
      title: 'Show Scroll Prompt',
      type: 'boolean',
      description: 'Show the scroll prompt at the bottom of the banner',
    },
  ],
  preview: {
    select: {
      title: 'title',
      media: 'image',
    },
    prepare(props) {
      return {
        ...props,
        subtitle: 'Page Banner',
      };
    },
  },
});
