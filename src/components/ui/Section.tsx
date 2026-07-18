import type { ReactNode } from 'react';

interface SectionProps {
  id: string;
  index: string; // ex: "02" — annotation façon cote de plan technique
  title: string;
  children: ReactNode;
}

export function Section({ id, index, title, children }: SectionProps) {
  const headingId = `${id}-heading`;

  return (
    <section
      id={id}
      aria-labelledby={headingId}
      className="border-border scroll-mt-20 border-t px-6 py-20 sm:px-10"
    >
      <div className="mx-auto max-w-5xl">
        <div className="mb-10 flex items-baseline gap-3">
          <span className="text-accent-primary font-mono text-sm" aria-hidden="true">
            // {index}
          </span>
          <h2
            id={headingId}
            className="font-mono text-2xl font-semibold tracking-tight sm:text-3xl"
          >
            {title}
          </h2>
        </div>
        {children}
      </div>
    </section>
  );
}
