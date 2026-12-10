'use client';

import React, { useEffect } from 'react';
import { Text } from '@repo/ui/text';
import { RenderIfCondition } from '@repo/ui/render-if-condition';
import { type SanityFormsIOEmbed } from '@/types/sanity-payloads';

function EmbeddedForm({
  appId,
  formId,
  embedPathId,
}: {
  appId: number;
  formId: number;
  embedPathId: number;
}) {
  useEffect(() => {
    const script = document.createElement('script');
    script.async = true;
    script.src = 'https://infinity-public-js.500apps.com/widget.min.js';
    script.onload = async () => {
      await window.wg.init(
        'forms',
        'ap1',
        appId,
        formId,
        'forms/12465/embed',
        { width: '1200px', height: '750px' },
        'widget',
        `forms-${appId}-${embedPathId}`
      );
    };
    document.head.appendChild(script);

    return () => {
      document.head.removeChild(script);
    };
  }, [appId, formId, embedPathId]);

  return <div id={`forms-${appId}-${embedPathId}`} />;
}

function FormsIOEmbed({ title, description, appId, formId, embedPathId }: SanityFormsIOEmbed) {
  const allIdsArePresent = Boolean(appId) && Boolean(formId) && Boolean(embedPathId);

  return (
    <section className="bg-off-white py-48 relative z-5 [clip-path:polygon(0%_0%,calc(50%-75px)_0%,50%_75px,calc(50%+75px)_0%,100%_0%,100%_100%,0%_100%)]">
      <div className="container space-y-10">
        <div className="max-w-2xl space-y-4 mx-auto text-center">
          <Text color="rock" style="h4">
            {title}
          </Text>
          <Text color="rock" style="bodySmall">
            {description}
          </Text>
        </div>
        <RenderIfCondition condition={allIdsArePresent}>
          <EmbeddedForm appId={appId} embedPathId={embedPathId} formId={formId} />
        </RenderIfCondition>
      </div>
    </section>
  );
}

export default FormsIOEmbed;
