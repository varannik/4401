import React from 'react';
import { loadCookieConsent } from '@/sanity/loader/loadQuery';
import CookieConsentComponent from './CookieConsentComponent';

async function CookieConsent() {
  const initial = await loadCookieConsent();

  return <CookieConsentComponent data={initial.data} />;
}

export default CookieConsent;
