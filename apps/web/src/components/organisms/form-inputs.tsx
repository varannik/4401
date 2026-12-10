import { Field, type FieldProps } from 'formik';
import { tv } from 'tailwind-variants';

const formInput = tv({
  base: 'bg-white py-4 px-4 rounded-md text-base text-rock',
  variants: {
    hasError: {
      true: 'border-red-500 border-2',
      false: '',
    },
  },
});

export function FormInput({
  name,
  placeholder,
  className,
  type = 'text',
}: {
  name: string;
  placeholder: string;
  className?: string;
  type?: React.HTMLInputTypeAttribute;
}): React.JSX.Element {
  return (
    <Field name={name}>
      {({ field, meta }: FieldProps) => (
        <input
          className={formInput({ class: className, hasError: Boolean(meta.touched && meta.error) })}
          placeholder={placeholder}
          type={type}
          {...field}
        />
      )}
    </Field>
  );
}

export function FormTextArea({
  name,
  placeholder,
  className,
  rows = 4,
}: {
  name: string;
  placeholder: string;
  className?: string;
  rows?: number;
}): React.JSX.Element {
  return (
    <Field name={name}>
      {({ field, meta }: FieldProps) => (
        <textarea
          className={formInput({ class: className, hasError: Boolean(meta.touched && meta.error) })}
          placeholder={placeholder}
          rows={rows}
          {...field}
        />
      )}
    </Field>
  );
}
