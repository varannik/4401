import { defineType } from 'sanity';

export default defineType({
  name: 'translatedExternalLink',
  title: 'External Link (translated)',
  type: 'object',
  fields: [
    {
      name: 'linkText',
      title: 'Link text',
      type: 'localeString',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'url',
      title: 'Url',
      type: 'url',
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
        subtitle: 'External Link (translated)',
      };
    },
  },
});
