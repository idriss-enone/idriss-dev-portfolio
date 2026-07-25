// src/components/ui/Textarea.tsx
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
      className={`bg-bg/20 text-text placeholder:text-text-secondary/50 focus:border-accent-primary focus:bg-bg/30 focus:ring-accent-primary/15 max-h-[400px] min-h-[120px] w-full resize-y rounded-md border px-4 py-2.5 transition-colors duration-200 placeholder:font-normal focus:ring-2 focus:outline-none ${
        error ? 'border-danger' : 'border-accent-cta/15 hover:border-accent-cta/30'
      } ${className}`}
      {...props}
    />
  );
}
