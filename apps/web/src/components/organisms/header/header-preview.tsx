'use client';
import { useSettings } from '@/sanity/loader/useQuery';
import HeaderLayout from './header-layout';

type Props = {
  initial: Parameters<typeof useSettings>[0];
  variant?: 'default' | 'transparent';
};

export default function NavbarPreview(props: Props) {
  const { data } = useSettings(props.initial);

  return <HeaderLayout data={data} variant={props.variant} />;
}
