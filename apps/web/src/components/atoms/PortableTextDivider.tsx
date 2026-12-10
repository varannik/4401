import React from 'react';
import { tv } from 'tailwind-variants';
import { LogoMark } from './icons';

type Props = {
  size?: 'default' | 'medium' | 'large';
};

const divider = tv({
  base: 'flex justify-between gap-x-10 items-center px-4 lg:px-16',
  variants: {
    size: {
      default: 'py-16',
      medium: 'py-20',
      large: 'py-24',
    },
  },
});

function PortableTextDivder({ size = 'default' }: Props) {
  return (
    <div
      className={divider({
        size,
      })}
    >
      <span className="h-1 flex-1 bg-olivine" />
      <LogoMark className="w-10 text-olivine" />
      <span className="h-1 flex-1 bg-olivine" />
    </div>
  );
}

export default PortableTextDivder;
