'use client';
import { useSettings } from '@/sanity/loader/useQuery';
import FooterLayout from './footer-layout';

type Props = {
  initial: Parameters<typeof useSettings>[0];
};

export default function FooterPreview(props: Props) {
  const { data } = useSettings(props.initial);

  return <FooterLayout data={data} />;
}
