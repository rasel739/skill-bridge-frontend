import { Input } from '@/components/ui/input';
import { Label } from '@/components/ui/label';
import { FocusEventHandler } from 'react';
import { ZodTypeAny } from 'zod';

interface FormFieldProps {
  form: {
    Field: React.ComponentType<any>;
  };
  name: string;
  label: string;
  type?: string;
  placeholder?: string;
  validator: ZodTypeAny;
  rightElement?: React.ReactNode;
}

export function FormField({
  form,
  name,
  label,
  type = 'text',
  placeholder = '',
  validator,
  rightElement,
}: FormFieldProps) {
  return (
    <form.Field
      name={name}
      validators={{
        onChange: ({ value }: { value: string }) => {
          const result = validator.safeParse(value);
          return result.success ? undefined : result.error.issues.map((e) => e.message);
        },
      }}
    >
      {(field: { name: string | undefined; state: { value: string | number | readonly string[] | undefined; meta: { errors: string | any[]; }; }; handleChange: (arg0: string) => void; handleBlur: FocusEventHandler<HTMLInputElement> | undefined; }) => (
        <div className='space-y-2'>
          <div className='flex items-center justify-between'>
            <Label htmlFor={field.name}>{label}</Label>
            {rightElement}
          </div>
          <div className='relative'>
            <Input
              id={field.name}
              type={type}
              placeholder={placeholder}
              value={field.state.value}
              onChange={(e) => field.handleChange(e.target.value)}
              onBlur={field.handleBlur}
            />
          </div>
          {field.state.meta.errors.length > 0 && (
            <p className='text-sm text-destructive'>{field.state.meta.errors[0]}</p>
          )}
        </div>
      )}
    </form.Field>
  );
}
