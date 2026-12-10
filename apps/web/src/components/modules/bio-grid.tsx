'use client';

import React, { useState, useEffect, useCallback } from 'react';
import * as Dialog from '@radix-ui/react-dialog';
import { Text } from '@repo/ui/text';
import { tv } from 'tailwind-variants';
import useEmblaCarousel from 'embla-carousel-react';
import { RenderIfCondition } from '@repo/ui/render-if-condition';
import type { SanityBioGrid, SanityBio } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';
import SanityPortableText from '../atoms/SanityPortableText';
import { LinkedinLogo } from '../organisms/footer/icons';
import { ChevronRight } from '../atoms/icons';

const bioCard = tv({
  base: 'flex-shrink-0 w-full transform transition-all duration-300 self-stretch !bg-olivine flex items-start flex-col relative',
  variants: {
    isActive: {
      true: 'scale-100',
      false: 'scale-95',
    },
  },
});

function BioCard({
  image,
  name,
  position,
  bio,
  linkedin,
  isActive,
}: SanityBio & {
  isActive: boolean;
}) {
  return (
    <Dialog.Root>
      <Dialog.Trigger asChild>
        <button
          className={bioCard({
            isActive,
          })}
          type="button"
        >
          <SanityImage className="w-full" height={540} image={image} width={540} />
          <div className="text-left bg-olivine py-10 px-6 relative z-10 w-full">
            <span className="w-[40px] h-[40px] transform rotate-45 flex bg-olivine absolute -top-[20px] left-1/2 translate -translate-x-1/2 z-0" />
            <div className="relative z-10">
              <Text className="!font-medium" style="bodyCopy">
                {name}
              </Text>
              <Text style="bodySmall">{position}</Text>
            </div>
          </div>
        </button>
      </Dialog.Trigger>
      <Dialog.Portal>
        <Dialog.Overlay className="w-full h-full bg-black/25 fixed top-0 left-0 z-[6000]" />
        <Dialog.Content className="p-6 w-full max-w-[900px] fixed top-0 left-0 h-screen overflow-auto lg:-translate-y-1/2 lg:h-auto lg:-translate-x-1/2 lg:top-1/2 lg:left-1/2 z-[7000] bg-off-white lg:p-0 lg:grid lg:grid-cols-2">
          <div className="flex justify-end pb-4 lg:hidden">
            <Dialog.Close className="text-rock flex items-center gap-x-2">
              <Text className="!font-medium" style="bodySmall">
                Close
              </Text>
              <ChevronRight className="w-4" />
            </Dialog.Close>
          </div>
          <SanityImage
            className="w-full h-[540px] object-cover"
            height={540}
            image={image}
            width={540}
          />
          <div className="lg:absolute lg:left-1/2 lg:h-full lg:overflow-scroll lg:p-10 pt-6">
            <div className="lg:space-y-8 pb-10">
              <div className="flex justify-between">
                <Text style="h5">{name}</Text>
                <Dialog.Close className="hidden lg:flex items-center gap-x-4">
                  <Text className="!font-medium" style="bodySmall">
                    Close
                  </Text>
                  <ChevronRight className="w-4" />
                </Dialog.Close>
              </div>
              <div className="flex justify-between">
                <Text style="bodySmall">{position}</Text>
                <RenderIfCondition condition={Boolean(linkedin)}>
                  <a
                    className="w-[30px] h-[30px] text-olivine"
                    href={linkedin}
                    rel="noopener"
                    target="_blank"
                  >
                    <LinkedinLogo />
                  </a>
                </RenderIfCondition>
              </div>
            </div>
            <SanityPortableText value={bio} />
          </div>
        </Dialog.Content>
      </Dialog.Portal>
    </Dialog.Root>
  );
}

function BioGrid({ bios, title, description }: SanityBioGrid) {
  const [selectedIndex, setSelectedIndex] = useState(0);

  const [emblaMainRef, emblaMainApi] = useEmblaCarousel({ loop: false });

  const onSelect = useCallback(() => {
    if (!emblaMainApi) return;
    setSelectedIndex(emblaMainApi.selectedScrollSnap());
  }, [emblaMainApi, setSelectedIndex]);

  useEffect(() => {
    if (!emblaMainApi) return;
    onSelect();
    emblaMainApi.on('select', onSelect);
    emblaMainApi.on('reInit', onSelect);
  }, [emblaMainApi, onSelect]);

  return (
    <section className="w-full bg-white pt-48 mb-24 overflow-hidden">
      <div className="container">
        <div className="space-y-6 pb-24 text-center max-w-xl mx-auto">
          <Text color="rock" style="h3">
            {title}
          </Text>
          <Text color="rock" style="bodyCopy">
            {description}
          </Text>
        </div>
        <div className="hidden lg:grid grid-cols-4 gap-10">
          {bios.map((bio) => (
            <BioCard isActive key={bio._key} {...bio} />
          ))}
        </div>
      </div>
      <div className="w-full px-16 lg:hidden" ref={emblaMainRef}>
        <div className="flex gap-x-4">
          {bios.map((bio, index) => (
            <BioCard isActive={selectedIndex === index} key={bio._key} {...bio} />
          ))}
        </div>
      </div>
    </section>
  );
}

export default BioGrid;
