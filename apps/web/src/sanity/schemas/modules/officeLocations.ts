import { defineType } from 'sanity';

export const officeLocation = defineType({
  name: 'officeLocation',
  title: 'Office Location',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'address',
      title: 'Address',
      type: 'portableText',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'location',
      title: 'Location',
      type: 'geopoint',
      validation: (Rule) => Rule.required(),
    },
    {
      name: 'bgColor',
      title: 'Background Color',
      type: 'colorSelect',
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare(props) {
      return {
        subtitle: 'Office Location',
        ...props,
      };
    },
  },
});

export default defineType({
  name: 'officeLocations',
  title: 'Office Locations',
  type: 'object',
  fields: [
    {
      name: 'title',
      title: 'Title',
      type: 'string',
    },
    {
      name: 'locations',
      title: 'Locations',
      type: 'array',
      of: [
        {
          type: 'officeLocation',
        },
      ],
    },
  ],
  preview: {
    select: {
      title: 'title',
    },
    prepare(props) {
      return {
        subtitle: 'Office Locations',
        ...props,
      };
    },
  },
});
