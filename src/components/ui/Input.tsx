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
      className={`bg-bg/20 text-text placeholder:text-text-secondary/50 w-full rounded-md border px-4 py-2.5 transition-colors duration-200 placeholder:font-normal focus-visible:ring-2 focus-visible:outline-none ${
        error
          ? 'border-danger focus-visible:border-danger focus-visible:ring-danger/20 focus-visible:ring-offset-danger/20 focus-visible:ring-offset-2'
          : 'border-border focus-visible:border-accent-primary focus-visible:ring-accent-primary/15 focus-visible:ring-offset-accent-primary/20 focus-visible:ring-offset-2'
      } ${className}`}
      {...props}
    />
  );
}
