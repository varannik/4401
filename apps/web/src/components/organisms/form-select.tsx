 
import React, { forwardRef } from 'react';
import * as Select from '@radix-ui/react-select';
import { tv } from 'tailwind-variants';
import { Field, type FieldProps } from 'formik';

const selectItem = tv({
  base: 'p-4 w-full hover:bg-off-white relative focus:outline-none',
});

const NULL_VALUE = '__NULL__';

// eslint-disable-next-line react/display-name -- because
export const SelectItem = forwardRef(
  (
    {
      children,
      className,
      ...props
    }: {
      children: React.ReactNode;
      className?: string;
      value: string;
    },
    forwardedRef: React.ForwardedRef<HTMLDivElement>
  ) => {
    return (
      <Select.Item className={selectItem({ class: className })} {...props} ref={forwardedRef}>
        <Select.ItemIndicator className="absolute inset-y-0 right-0 flex items-center pr-4 bg-off-white w-full h-full -z-0" />
        <Select.ItemText>
          <div className="relative text-rock">{children}</div>
        </Select.ItemText>
      </Select.Item>
    );
  }
);

const formSelect = tv({
  slots: {
    trigger:
      'w-full relative !bg-white py-4 px-4 rounded-md text-base text-rock flex justify-between focus:outline-none',
    content:
      'bg-white text-base text-rock appearance-none rounded-md border-off-white border-2 w-[var(--radix-select-trigger-width)] shadow-xl',
  },
  variants: {
    hasError: {
      true: { trigger: 'border-red-500 border-2' },
      false: {},
    },
  },
});

function FormSelect({
  placeholder,
  children,
  className,
  name,
}: {
  placeholder: string;
  children: React.ReactNode;
  className?: string;
  name: string;
}) {
  return (
    <Field name={name}>
      {({ field, meta }: FieldProps) => {
        const { trigger, content } = formSelect({
          hasError: Boolean(meta.touched && meta.error),
        });
        return (
          <Select.Root
            onOpenChange={() => {
              field.onBlur({ target: { value: field.value, name: field.name } });
            }}
            onValueChange={(value) => {
              field.onChange({ target: { value, name: field.name } });
            }}
            value={field.value || NULL_VALUE}
          >
            <Select.Trigger className={trigger({ class: className })}>
              <Select.Value placeholder={placeholder} />
              <Select.Icon className="SelectIcon" />
            </Select.Trigger>
            <Select.Portal>
              <Select.Content className={content()} position="popper" side="bottom" sideOffset={10}>
                <Select.Viewport className="w-full">
                  <SelectItem className="text-rock" key={NULL_VALUE} value={NULL_VALUE}>
                    {placeholder}
                  </SelectItem>
                  {children}
                </Select.Viewport>
              </Select.Content>
            </Select.Portal>
          </Select.Root>
        );
      }}
    </Field>
  );
}

export default FormSelect;
