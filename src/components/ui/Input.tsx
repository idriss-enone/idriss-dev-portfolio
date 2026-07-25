import type { InputHTMLAttributes } from 'react';

interface InputProps extends InputHTMLAttributes<HTMLInputElement> {
  error?: string;
}

export default function Input({ id, className = '', error, ...props }: InputProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <input
      id={id}
      aria-invalid={!!error}
      aria-describedby={errorId}
      className={`focus:border-ink-800 dark:focus:border-azure-500 placeholder:text-muted-foreground w-full rounded-md border bg-transparent px-4 py-2 transition-colors ${
        error ? 'border-danger' : 'border-border'
      } ${className}`}
      {...props}
    />
  );
}
