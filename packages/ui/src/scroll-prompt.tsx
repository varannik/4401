import React from 'react';
import { tv, type VariantProps } from 'tailwind-variants';
import { Slot } from '@radix-ui/react-slot';

const scrollPrompt = tv({
  base: 'ui-w-10 ui-h-10 ui-bg-rock/80 ui-text-off-white ui-rounded-full flex items-center justify-center ui-overflow-hidden',
});

type ScrollPromptVariants = VariantProps<typeof scrollPrompt>;

interface ScrollPromptProps extends ScrollPromptVariants {
  asChild?: boolean;
  className?: string;
}

export function ScrollPrompt({ asChild, className }: ScrollPromptProps): React.JSX.Element {
  const Component: React.ElementType = asChild ? Slot : 'div';

  return (
    <Component className={scrollPrompt({ class: className })}>
      <svg
        className="ui-fill-current ui-w-5 ui-animate-scroll-prompt"
        fill="none"
        viewBox="0 0 21 20"
        xmlns="http://www.w3.org/2000/svg"
      >
        <path d="M10.2388 13.5524L3.49294 6.85367L0.248292 10.0742L10.2483 20L20.2483 10.0742L17.0137 6.86365L10.2388 13.5524Z" />
        <path d="M10.2478 7.07325L13.8105 3.53699L10.2478 0.000727243L6.68507 3.53699L10.2478 7.07325Z" />
      </svg>
    </Component>
  );
}
