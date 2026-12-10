import React from 'react';
import { Text } from '@repo/ui/text';
import { ScrollPrompt } from '@repo/ui/scroll-prompt';
import { RenderIfCondition } from '@repo/ui/render-if-condition';
import type { SanityPageBanner } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';
import ParallaxWindow from '../organisms/ParallaxWindow';

function PageBanner({ image, title, subtitle, showScrollPrompt }: SanityPageBanner) {
  return (
    <section className="h-[100vh] w-full relative bg-rock flex justify-center flex-col items-center">
      <div className="relative z-10 text-center space-y-2 lg:space-y-4 container xl:space-y-10">
        <Text color="white" style="h1">
          {title}
        </Text>
        <Text className="max-w-xl mx-auto" color="white" style="h5">
          {subtitle}
        </Text>
      </div>
      <ParallaxWindow
        className="w-full h-[calc(100vh+75px)] absolute left-0 top-0 z-0 bg-rock"
        offset={200}
      >
        <SanityImage
          className="object-cover object-center h-full w-full absolute top-0 left-0 z-0"
          height={1080}
          image={image}
          priority
          width={1920}
        />
      </ParallaxWindow>
      <RenderIfCondition condition={Boolean(showScrollPrompt)}>
        <ScrollPrompt className="absolute bottom-[25px] text-off-white" />
      </RenderIfCondition>
    </section>
  );
}

export default PageBanner;
