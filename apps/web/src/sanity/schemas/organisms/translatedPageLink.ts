import { defineType } from 'sanity';

export default defineType({
  name: 'translatedPageLink',
  title: 'Page Link (translated)',
  type: 'object',
  fields: [
    {
      name: 'linkText',
      title: 'Link text',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'page',
      title: 'Page',
      type: 'reference',
      to: [
        {
          type: 'home',
        },
        {
          type: 'page',
        },
        {
          type: 'blogPortal',
        },
        {
          type: 'post',
        },
      ],
      validation: (Rule) => Rule.required(),
    },
  ],
  preview: {
    select: {
      title: 'linkText.en',
    },
    prepare(props) {
      return {
        title: props.title,
        subtitle: 'Page Link (translated)',
      };
    },
  },
});
