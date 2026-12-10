import React from 'react';
import { Button } from '@repo/ui/button';
import type { SanityCTA } from '@/types/sanity-payloads';
import PageLink from '../atoms/SanityPageLink';

function CallToAction({ variant, linkType, internalLink, externalLink }: SanityCTA) {
  if (linkType === 'internal' && internalLink) {
    return (
      <Button asChild style={variant}>
        <PageLink _type={internalLink._type} page={internalLink.page}>
          {internalLink.linkText}
        </PageLink>
      </Button>
    );
  }

  if (linkType === 'external' && externalLink) {
    return (
      <Button asChild style={variant}>
        <a href={externalLink.url} rel="noopener noreferrer" target="_blank">
          {externalLink.linkText}
        </a>
      </Button>
    );
  }

  return null;
}

export default CallToAction;
