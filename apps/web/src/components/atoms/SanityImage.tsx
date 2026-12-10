import type { ImageProps } from 'next/image';
import NextImage from 'next/image';
import { urlForImage } from '@/sanity/lib/utils';
import { type SanityImageWithAlt } from '@/types/sanity-payloads';

type Props = {
  image?: SanityImageWithAlt;
  priority?: boolean;
  fallBack?: React.ReactNode;
  width: number;
  height: number;
  dpr?: number;
  isFluid?: boolean;
} & Omit<ImageProps, 'src' | 'alt' | 'width' | 'height'>;

const EXCLUDED_EXTENSIONS = ['svg', 'gif'];

function SanityImage({
  image: source,
  fallBack,
  className,
  width,
  height,
  priority,
  fill,
  objectFit,
  dpr = 2,
  isFluid = false,
}: Props) {
  if (!source) {
    return <>{fallBack}</>;
  }

  if (EXCLUDED_EXTENSIONS.includes(source.extension)) {
    return (
      <NextImage
        alt={source.alt}
        className={className}
        height={height}
        src={source.url}
        width={width}
      />
    );
  }

  const image = source.asset?._ref;

  if (!image) {
    return <>{fallBack}</>;
  }

  const imageSrc = isFluid
    ? urlForImage(source)?.width(width).dpr(dpr).url()
    : urlForImage(source)?.height(height).width(width).dpr(dpr).url();

  return (
    <NextImage
      alt={source.alt}
      className={className}
      fill={fill}
      height={height}
      objectFit={objectFit}
      priority={priority}
      src={imageSrc!}
      width={width}
    />
  );
}

export default SanityImage;
