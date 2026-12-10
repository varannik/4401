// ./schemas/localeStringType.ts

import { defineType } from 'sanity';

// Since schemas are code, we can programmatically build
// fields to hold translated values. We'll use this array
// of languages to determine which fields to define.
const supportedLanguages = [
  { id: 'en', title: 'English', isDefault: true },
  { id: 'ar', title: 'Arabic' },
];

export const baseLanguage = supportedLanguages.find((l) => l.isDefault);

export const localePortableText = defineType({
  title: 'Localized portable text',
  name: 'localePortableText',
  type: 'object',
  // Fieldsets can be used to group object fields.
  // Here we omit a fieldset for the "default language",
  // making it stand out as the main field.
  fieldsets: [
    {
      title: 'Translations',
      name: 'translations',
      options: { collapsible: true },
    },
  ],
  // Dynamically define one field per language
  // @ts-expect-error -- TS doesn't like the dynamic fields
  fields: [
    ...supportedLanguages.map((lang) => ({
      title: lang.title,
      name: lang.id,
      type: 'portableText',
      fieldset: lang.isDefault ? null : 'translations',
    })),
  ],
});
