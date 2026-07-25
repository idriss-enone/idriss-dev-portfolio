import type { ReactNode } from 'react';
import { useInView } from '@/hooks/useInView';

interface SectionProps {
  id: string;
  index?: string;
  title: string;
  description?: string;
  children: ReactNode;
}

/**
 * Dans `title`, tout texte entre crochets `[comme ceci]` est mis en couleur
 * d'accent — ex: title="Démarrons [votre Projet]".
 */

export function Section({ id, title, description, children }: SectionProps) {
  const headingId = `${id}-heading`;
  const { ref, inView } = useInView<HTMLElement>();

  const parts = title.split(/\[(.*?)\]/);

  return (
    <section
      ref={ref}
      id={id}
      aria-labelledby={headingId}
      className={`border-border relative scroll-mt-20 border-t px-4 py-24 transition-all duration-700 ease-out sm:px-10 ${
        inView ? 'translate-y-0 opacity-100' : 'translate-y-6 opacity-0'
      }`}
    >
      <div
        className="pointer-events-none absolute inset-0 overflow-hidden"
        aria-hidden="true"
      >
        <div className="bg-accent-cta/5 absolute top-1/2 left-1/2 h-[800px] w-[1200px] -translate-x-1/2 -translate-y-1/2 rounded-full blur-3xl"></div>
      </div>

      <div className="relative z-10 mx-auto max-w-5xl">
        <div className="mb-16 text-center">
          <span
            className="border-accent-cta/20 bg-accent-cta/10 text-accent-primary mb-4 inline-block rounded-full border px-4 py-1.5 font-mono text-sm"
            aria-hidden="true"
          >
            {`</${id}>`}
          </span>

          <h2
            id={headingId}
            className="mb-4 font-mono text-3xl font-bold tracking-tight md:text-4xl lg:text-5xl"
          >
            {parts.map((part, i) =>
              i % 2 === 1 ? (
                <span key={`${part}-${i}`} className="text-accent-primary">
                  {part}
                </span>
              ) : (
                part
              ),
            )}
          </h2>
          {description && (
            <p className="text-text-secondary mx-auto max-w-lg">{description}</p>
          )}
        </div>
        {children}
      </div>
    </section>
  );
}
