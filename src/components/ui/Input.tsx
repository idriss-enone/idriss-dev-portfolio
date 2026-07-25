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
      className={`bg-bg/20 text-text placeholder:text-text-secondary/50 focus-visible:border-accent-primary focus-visible:bg-bg/30 focus-visble:ring-accent-primary/15 w-full rounded-md border px-4 py-2.5 transition-colors duration-200 placeholder:font-normal focus:outline-none focus-visible:ring-2 focus-visible:outline-none ${
        error ? 'border-danger' : 'border-accent-cta/15 hover:border-accent-cta/30'
      } ${className}`}
      {...props}
    />
  );
}

{
  /**focus:border-ink-800 dark:focus:border-azure-500 
        placeholder:text-muted-foreground
         w-full rounded-md border bg-transparent 
         px-4 py-2 transition-colors ${
        error ? 'border-danger' : 'border-border */
}
