import { defineType } from 'sanity';

export default defineType({
  name: 'contactForm',
  title: 'Contact Form',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'successMessage',
      title: 'Success Message',
      type: 'string',
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare(props) {
      return {
        subtitle: 'Contact Form',
        ...props,
      };
    },
  },
});
