import { defineField, defineType } from 'sanity';

export default defineType({
  name: 'cookieConsent',
  title: 'Cookie Consent',
  type: 'document',
  fields: [
    defineField({
      name: 'consentModalTitle',
      title: 'Consent Modal Title',
      type: 'localeString',
    }),
    defineField({
      name: 'consentModalDescription',
      title: 'Consent Modal Description',
      type: 'localeText',
    }),
    defineField({
      name: 'acceptAllBtn',
      title: 'Accept All Button',
      type: 'localeString',
    }),
    defineField({
      name: 'rejectAllBtn',
      title: 'Reject All Button',
      type: 'localeString',
    }),
    defineField({
      name: 'showPreferencesBtn',
      title: 'Show Preferences Button',
      type: 'localeString',
    }),
    defineField({
      name: 'savePreferencesBtn',
      title: 'Save Preferences Button',
      type: 'localeString',
    }),
    defineField({
      name: 'preferencesModalTitle',
      title: 'Preferences Modal Title',
      type: 'localeString',
    }),
    defineField({
      name: 'requiredCookiesTitle',
      title: 'Required Cookies Title',
      type: 'localeString',
    }),
    defineField({
      name: 'requiredCookiesDescription',
      title: 'Required Cookies Description',
      type: 'localeText',
    }),
    defineField({
      name: 'privacyPolicyLink',
      title: 'Privacy Policy Link',
      type: 'translatedPageLink',
    }),
  ],
});
