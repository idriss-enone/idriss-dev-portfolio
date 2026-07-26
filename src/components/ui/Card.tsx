import type { ReactNode } from 'react';

export default function Card({
  className = '',
  children,
}: {
  className?: string;
  children: ReactNode;
}) {
  return (
    <div
      className={`border-accent-cta/10 hover:border-accent-cta/20 rounded-2xl border backdrop-blur-xl transition-colors duration-200 ${className}`}
      style={{
        background: 'var(--card-bg)',
        boxShadow: 'var(--card-shadow), inset 0 1px 0 0 rgb(255 255 255 / 8%)',
      }}
    >
      {children}
    </div>
  );
}
