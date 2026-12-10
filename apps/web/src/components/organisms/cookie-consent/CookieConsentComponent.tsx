'use client';

import { useEffect } from 'react';
import { useCurrentLocale } from 'next-i18n-router/client';
import * as CookieConsent from 'vanilla-cookieconsent';
import { type SanityCookieConsentQuery } from '@/types/sanity-payloads';
import { resolveHref } from '@/sanity/lib/utils';
import i18nConfig from '../../../../i18nConfig';

export const pluginConfig = {
  guiOptions: {
    consentModal: {
      layout: 'box',
      position: 'bottom right',
      equalWeightButtons: true,
      flipButtons: false,
    },
    preferencesModal: {
      layout: 'box',
      position: 'left',
      equalWeightButtons: true,
      flipButtons: false,
    },
  },

  categories: {
    necessary: {
      readOnly: true,
      enabled: true,
    },
  },
};

function CookieConsentComponent({ data }: { data: SanityCookieConsentQuery }) {
  const currentLocale = useCurrentLocale(i18nConfig) as 'en' | 'ar';
  const privacyPolicyHref = resolveHref(
    data.privacyPolicyLink.page._type,
    data.privacyPolicyLink.page.slug
  );

  useEffect(() => {
    async function initCookieConsent() {
      // @ts-expect-error -- this is intentional
      await CookieConsent.run({
        ...pluginConfig,
        language: {
          default: currentLocale,
          translations: {
            en: {
              consentModal: {
                title: data.consentModalTitle.en,
                description: data.consentModalDescription.en,
                acceptAllBtn: data.acceptAllBtn.en,
                acceptNecessaryBtn: data.rejectAllBtn.en,
                showPreferencesBtn: data.showPreferencesBtn.en,
                footer: `<a href="${privacyPolicyHref}">${data.privacyPolicyLink.linkText.en}</a>`,
              },
              preferencesModal: {
                title: data.preferencesModalTitle.en,
                acceptAllBtn: data.acceptAllBtn.en,
                acceptNecessaryBtn: data.rejectAllBtn.en,
                savePreferencesBtn: data.savePreferencesBtn.en,
                closeIconLabel: 'Close',
                sections: [
                  {
                    title: data.requiredCookiesTitle.en,
                    description: data.requiredCookiesDescription.en,
                    linkedCategory: 'necessary',
                  },
                ],
              },
            },
            ar: {
              consentModal: {
                title: data.consentModalTitle.ar,
                description: data.consentModalDescription.ar,
                acceptAllBtn: data.acceptAllBtn.ar,
                acceptNecessaryBtn: data.acceptAllBtn.ar,
                showPreferencesBtn: data.showPreferencesBtn.ar,
                footer: `<a href="${privacyPolicyHref}">${data.privacyPolicyLink.linkText.ar}</a>`,
              },
              preferencesModal: {
                title: data.preferencesModalTitle.ar,
                acceptAllBtn: data.acceptAllBtn.ar,
                acceptNecessaryBtn: data.acceptAllBtn.ar,
                savePreferencesBtn: data.savePreferencesBtn.ar,
                closeIconLabel: 'Close',
                sections: [
                  {
                    title: data.requiredCookiesTitle.ar,
                    description: data.requiredCookiesDescription.ar,
                    linkedCategory: 'necessary',
                  },
                ],
              },
            },
          },
        },
      });
    }
    // eslint-disable-next-line @typescript-eslint/no-floating-promises -- this is intentional
    initCookieConsent();
  }, [currentLocale, data]);

  return null;
}

export default CookieConsentComponent;
