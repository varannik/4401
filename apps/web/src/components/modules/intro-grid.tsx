import React from 'react';
import type { SanityIntroGrid } from '@/types/sanity-payloads';
import SanityImage from '../atoms/SanityImage';
import SanityPortableText from '../atoms/SanityPortableText';

function ImageTextItem({ image, text }: SanityIntroGrid['imageText']) {
  return (
    <div className="bg-rock col-span-12 grid grid-cols-12 items-center py-32 px-4 gap-y-10 lg:px-0 relative">
      <div className="aspect-[5/4] relative col-span-12 lg:col-start-2 lg:col-span-5">
        <SanityImage
          className="w-full h-[101%] absolute top-0 left-0 object-cover"
          height={1900}
          image={image}
          priority
          width={1900}
        />
      </div>
      <div className="col-span-12 lg:col-start-8 lg:col-span-4 text-off-white">
        <SanityPortableText value={text} />
      </div>
      <div className="bg-rock [clip-path:polygon(50%_100%,0_0,100%_0)] h-[74px] w-[175px] absolute -bottom-[74px] left-1/2 transform -translate-x-1/2" />
    </div>
  );
}

function IntroGrid({ imageText, textLeft, textRight }: SanityIntroGrid) {
  return (
    <div className="bg-off-white grid grid-cols-12 relative z-10 lg:[clip-path:polygon(0%_0%,calc(50%-75px)_0%,50%_75px,calc(50%+75px)_0%,100%_0%,100%_100%,0%_100%)] lg:gap-16 pb-24">
      <ImageTextItem {...imageText} />
      <div className="bg-white col-span-12 px-6 py-32 mx-4 lg:col-span-6 lg:p-24 lg:[clip-path:polygon(calc(100%-75px)_0,100%_65px,100%_100%,0_100%,0_0)] mb-6 lg:mb-0 lg:mx-0 lg:ml-[70px]">
        <SanityPortableText value={textLeft} />
      </div>
      <div className="bg-white col-span-12 px-6 py-10 mx-4 lg:col-span-6 lg:col-start-7 lg:p-24 lg:[clip-path:polygon(75px_0,100%_0,100%_100%,0_100%,0_65px)] lg:mx-0 lg:mr-[70px]">
        <SanityPortableText value={textRight} />
      </div>
    </div>
  );
}

export default IntroGrid;
