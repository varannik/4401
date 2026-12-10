import { defineType, defineArrayMember } from 'sanity';

export default defineType({
  name: 'pageModules',
  title: 'Page Modules',
  type: 'array',
  of: [
    defineArrayMember({
      type: 'pageBanner',
    }),
    defineArrayMember({
      type: 'introGrid',
    }),
    defineArrayMember({
      type: 'imageTextGroup',
    }),
    defineArrayMember({
      type: 'imageTextItem',
    }),
    defineArrayMember({
      type: 'textBlock',
    }),
    defineArrayMember({
      type: 'cardGrid',
    }),
    defineArrayMember({
      type: 'ctaBanner',
    }),
    defineArrayMember({
      type: 'logoGrid',
    }),
    defineArrayMember({
      type: 'timelineSlider',
    }),
    defineArrayMember({
      type: 'bioGrid',
    }),
    defineArrayMember({
      type: 'contactForm',
    }),
    defineArrayMember({
      type: 'formIOEmbed',
    }),
    defineArrayMember({
      type: 'officeLocations',
    }),
    defineArrayMember({
      type: 'animationBlock',
    }),
    defineArrayMember({
      type: 'imageCarousel',
    }),
    defineArrayMember({
      type: 'textGrid',
    }),
    defineArrayMember({
      type: 'benefitsGrid',
    }),
  ],
});
