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
      className={`max-h-[400px] min-h-[120px] w-full resize-y rounded-md border bg-transparent px-4 py-2 ${
        error ? 'border-danger' : 'border-border'
      } ${className}`}
      {...props}
    />
  );
}
