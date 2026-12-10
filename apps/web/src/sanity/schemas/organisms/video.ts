import { defineType, defineField } from 'sanity';

export default defineType({
  name: 'video',
  type: 'object',
  fields: [
    defineField({
      name: 'mp4',
      type: 'file',
      title: 'File',
      description: 'Use this field to upload a video file',
    }),
    defineField({
      name: 'link',
      type: 'url',
      title: 'Link',
      description:
        'Use this field to link to the video on YouTube or Vimeo note(only one of the fields should be filled)',
    }),
    defineField({
      name: 'title',
      type: 'string',
      title: 'Title',
      description: 'used for accessibility purposes',
    }),
  ],
});
