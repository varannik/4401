import { defineType } from 'sanity';

export default defineType({
  name: 'externalLink',
  title: 'External Link',
  type: 'object',
  fields: [
    {
      name: 'linkText',
      title: 'Link text',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'url',
      title: 'Url',
      type: 'url',
      validation: (Rule) => Rule.required(),
    },
  ],
});
