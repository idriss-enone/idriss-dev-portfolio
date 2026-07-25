import type { LabelHTMLAttributes } from 'react';

interface FormFieldProps extends LabelHTMLAttributes<HTMLLabelElement> {
  label: string;
  error?: string;
  required?: boolean;
}

/**
 * Champ de formulaire accessible — relie label et input via htmlFor/id
 */
export default function FormField({
  id,
  label,
  required = false,
  error,
  children,
}: FormFieldProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <div>
      <label htmlFor={id} className="text-muted-foreground mb-2 block font-mono text-sm">
        {label}
        {required && (
          <span className="ml-1 text-red-500" aria-hidden="true">
            *
          </span>
        )}
      </label>

      {children}

      {error && (
        <p id={errorId} role="alert" className="text-danger mt-1 font-mono text-xs">
          {error}
        </p>
      )}
    </div>
  );
}
