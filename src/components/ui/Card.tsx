import type { ReactNode } from 'react';

interface CardProps {
  className?: string;
  children: ReactNode;
}

export default function Card({ className = '', children }: CardProps) {
  return (
    <div
      style={{ background: 'var(--card-bg)' }}
      className={`border-accent-cta/10 hover:border-accent-cta/20 rounded-2xl border shadow-[inset_0_1px_0_0_rgba(255,255,255,0.06)] backdrop-blur-xl transition-colors ${className}`}
    >
      {children}
    </div>
  );
}
