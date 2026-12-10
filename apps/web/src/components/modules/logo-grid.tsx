import React from 'react';
import { Text } from '@repo/ui/text';
import { RenderIfCondition } from '@repo/ui/render-if-condition';
import type { SanityLogoGrid } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';

function LogoGrid({ title, description, logos }: SanityLogoGrid) {
  return (
    <section className="bg-white w-full overflow-hidden">
      <div className="container text-center py-16 lg:py-40 space-y-16">
        <Text style="h4">{title}</Text>
        <RenderIfCondition condition={Boolean(description)}>
          <Text style="bodyCopy">{description}</Text>
        </RenderIfCondition>
        <div className="flex items-center">
          <div className="flex gap-24 animate-slide-left flex-shrink-0 pr-24">
            {logos.map((logo) => (
              <div
                className="w-[100px] h-[80px] flex-shrink-0 relative lg:w-[180px]"
                key={logo._key}
              >
                <SanityImage
                  className="object-contain w-full h-full"
                  dpr={2}
                  height={400}
                  image={logo}
                  isFluid
                  width={200}
                />
              </div>
            ))}
          </div>
          <div className="flex gap-24 animate-slide-left flex-shrink-0 pr-24">
            {logos.map((logo) => (
              <div
                className="w-[100px] h-[80px] flex-shrink-0 relative lg:w-[180px]"
                key={logo._key}
              >
                <SanityImage
                  className="object-contain w-full h-full"
                  dpr={2}
                  height={400}
                  image={logo}
                  isFluid
                  width={200}
                />
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}

export default LogoGrid;
