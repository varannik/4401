import { defineField } from 'sanity';

export default defineField({
  name: 'colorSelect',
  type: 'string',
  title: 'Color Select',
  options: {
    list: [
      'rock',
      'earth',
      'off-white',
      'serpentine',
      'olivine',
      'canyon',
      'sand',
      'shale',
      'calcite',
      'transparent',
      'white',
    ],
  },
});
