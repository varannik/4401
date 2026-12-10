import { defineType } from 'sanity';

export default defineType({
  name: 'pageLink',
  title: 'Page Link',
  type: 'object',
  fields: [
    {
      name: 'linkText',
      title: 'Link text',
      type: 'string',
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
});
