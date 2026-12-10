import React from 'react';
import { format } from 'date-fns';
import { Text } from '@repo/ui/text';
import { Button } from '@repo/ui/button';
import Link from 'next/link';
import type { SanityImageWithAlt } from '@/types/sanity-payloads';
import SanityImage from '@/components/atoms/SanityImage';

type Props = {
  title: string;
  subtitle: string;
  featureImage: SanityImageWithAlt;
  postDate: string;
};

function PostHeader({ title, subtitle, postDate, featureImage }: Props) {
  return (
    <div>
      <div className="container pt-24 space-y-10 pb-10 lg:pt-40 lg:pb-16">
        <Button asChild iconPosition="left" style="typeStyle">
          <Link href="/blog">All articles</Link>
        </Button>
        <Text style="h2">{title}</Text>
        <div className="flex justify-between">
          <Text style="bodyCopy">{subtitle}</Text>
          <Text color="serpentine" style="bodyCopy">
            {format(new Date(postDate), 'dd/MM/yyyy')}
          </Text>
        </div>
      </div>
      <div className="aspect-[5/4] relative w-full lg:aspect-[10/4]">
        <SanityImage
          className="w-full h-full absolute object-cover"
          height={900}
          image={featureImage}
          width={1440}
        />
      </div>
    </div>
  );
}

export default PostHeader;
