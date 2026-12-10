/* eslint-disable @typescript-eslint/no-unsafe-call -- Todo figure out why this is needed */
import React from 'react';
import { tv, type VariantProps } from 'tailwind-variants';
import { Slot, Slottable } from '@radix-ui/react-slot';
import { RenderIfCondition } from './render-if-condition';
import { Spinner } from './spinner';

function ButtonIcon({ className }: { className?: string }): React.JSX.Element {
  return (
    <svg
      className={`ui-fill-current ui-w-5 ui-translate ui-transition-transform group-active:ui-rotate-90 ui-duration-200 ${className}`}
      viewBox="0 0 21 20"
      xmlns="http://www.w3.org/2000/svg"
    >
      <path d="M14.3796 10.0095L7.68082 16.7553L10.9014 20L20.8271 10L10.9014 -4.33869e-07L7.6908 3.2346L14.3796 10.0095Z" />
      <path
        className="transform -ui-translate-x-0 group-hover:ui-translate-x-3 ui-transition-[transform,opacity] ui-duration-500 ui-ease-in-out ui-opacity-100 group-hover:ui-opacity-0 group-active:!ui-opacity-100 group-active:!ui-translate-x-0"
        d="M7.90033 10.0005L4.36407 6.43774L0.827815 10.0005L4.36407 13.5632L7.90033 10.0005Z"
      />
    </svg>
  );
}

const button = tv({
  base: 'ui-text-lg ui-transition-colors ui-duration-200 ui-inline-flex ui-items-center ui-gap-4 ui-group',
  variants: {
    style: {
      solidHigh:
        'ui-bg-canyon ui-text-off-white hover:ui-bg-rock active:ui-bg-canyon active:ui-text-rock ui-py-2 ui-px-5 ui-rounded-tr-[0.438rem] ui-rounded-bl-[0.438rem] ui-h-12',
      solidMedium:
        'ui-bg-rock ui-text-off-white hover:ui-bg-canyon active:ui-text-rock ui-py-2 ui-px-5 ui-rounded-tr-[0.438rem] ui-rounded-bl-[0.438rem] ui-h-12',
      formSubmit:
        'ui-bg-rock ui-text-off-white hover:ui-bg-canyon active:ui-text-rock ui-py-2 ui-px-5 ui-rounded-tr-[0.438rem] ui-rounded-bl-[0.438rem] ui-h-12 ui-text-center ui-justify-center',
      solidLow:
        'ui-bg-off-white ui-text-shale hover:ui-text-canyon active:ui-bg-canyon active:ui-text-off-white ui-py-2 ui-px-5 ui-rounded-tr-[0.438rem] ui-rounded-bl-[0.438rem] ui-h-12',
      ghost:
        'ui-text-canyon ui-border-canyon ui-border-2 hover:ui-border-rock hover:ui-text-rock active:ui-bg-canyon active:ui-text-rock active:ui-border-canyon ui-py-2 ui-px-5 ui-rounded-tr-[0.438rem] ui-rounded-bl-[0.438rem] ui-h-12',
      typeStyle: 'ui-text-rock hover:ui-text-canyon',
      typeStyleReversed: 'ui-text-off-white hover:ui-text-off-white/50',
      typeStyleInherit: 'ui-text-inherit hover:ui-opacity-50',
      icon: 'ui-text-rock hover:ui-text-canyon',
    },
    isLoading: {
      true: 'ui-cursor-not-allowed ui-pointer-events-none',
    },
  },
  defaultVariants: {
    style: 'solidHigh',
  },
});

type ButtonVariants = VariantProps<typeof button>;

export interface ButtonProps extends ButtonVariants {
  children?: React.ReactNode;
  asChild?: boolean;
  className?: string;
  iconPosition?: 'left' | 'right';
  type?: 'button' | 'submit' | 'reset';
}

const typesWithIcon = [
  'solidHigh',
  'solidMedium',
  'solidLow',
  'typeStyle',
  'typeStyleReversed',
  'typeStyleInherit',
];

export function Button({
  asChild,
  className,
  iconPosition = 'right',
  children,
  style,
  ...props
}: ButtonProps): React.JSX.Element {
  const Component: React.ElementType = asChild ? Slot : 'button';

  const hasIcon = Boolean(style && typesWithIcon.includes(style));

  if (style === 'icon') {
    return (
      <Component className={button({ style, class: className })} {...props}>
        <RenderIfCondition condition={Boolean(iconPosition === 'left')} fallback={<ButtonIcon />}>
          <div className="ui-transform ui-rotate-180">
            <ButtonIcon />
          </div>
        </RenderIfCondition>
        <Slottable>{children}</Slottable>
      </Component>
    );
  }

  return (
    <Component className={button({ style, class: className })} {...props}>
      <RenderIfCondition condition={Boolean(hasIcon && iconPosition === 'left')}>
        {props.isLoading ? (
          <Spinner className="ui-w-5" />
        ) : (
          <div className="ui-transform ui-rotate-180">
            <ButtonIcon />
          </div>
        )}
      </RenderIfCondition>
      <Slottable>{children}</Slottable>
      <RenderIfCondition condition={Boolean(!hasIcon && props.isLoading)}>
        <Spinner className="ui-w-5" />
      </RenderIfCondition>
      <RenderIfCondition condition={Boolean(hasIcon && iconPosition === 'right')}>
        {props.isLoading ? <Spinner className="ui-w-5" /> : <ButtonIcon />}
      </RenderIfCondition>
    </Component>
  );
}
