import type { TextareaHTMLAttributes } from 'react';

interface TextareaProps extends TextareaHTMLAttributes<HTMLTextAreaElement> {
  error?: string;
}

export default function Textarea({ error, id, className = '', ...props }: TextareaProps) {
  const errorId = error ? `${id}-error` : undefined;

  return (
    <textarea
      id={id}
      aria-invalid={!!error}
      aria-describedby={errorId}
      className={`bg-bg/20 text-text placeholder:text-text-secondary/50 max-h-[400px] min-h-[120px] w-full resize-y rounded-md border px-4 py-2.5 transition-colors duration-200 placeholder:font-normal focus-visible:ring-2 focus-visible:outline-none ${
        error
          ? 'border-danger focus-visible:border-danger focus-visible:ring-danger/20 focus-visible:ring-offset-danger/20 focus-visible:ring-offset-2'
          : 'border-border focus-visible:border-accent-primary focus-visible:ring-accent-primary/15 focus-visible:ring-offset-accent-primary/20 focus-visible:ring-offset-2'
      } ${className}`}
      {...props}
    />
  );
}
