import { defineType, defineArrayMember } from 'sanity';

export default defineType({
  name: 'bioGrid',
  title: 'Bio Grid',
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
      name: 'bios',
      title: 'Bios',
      type: 'array',
      of: [
        defineArrayMember({
          type: 'reference',
          to: [
            {
              type: 'staffBio',
            },
          ],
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
        subtitle: 'Bio Grid',
        ...props,
      };
    },
  },
});
