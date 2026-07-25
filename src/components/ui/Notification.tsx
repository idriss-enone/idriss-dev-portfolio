import { CheckCircle2, X, XCircle } from 'lucide-react';
import type { ReactNode } from 'react';

interface NotificationProps {
  variant: 'success' | 'danger';
  children: ReactNode;
  onDismiss?: () => void;
}

export function Notification({ variant, children, onDismiss }: NotificationProps) {
  const isSuccess = variant === 'success';
  const Icon = isSuccess ? CheckCircle2 : XCircle;
  const accentVar = isSuccess ? 'var(--success)' : 'var(--danger)';
  return (
    <div
      role="status"
      aria-live="polite"
      className="bg-surface flex items-start gap-3 rounded-lg border-l-4 px-4 py-3"
      style={{ borderLeftColor: accentVar }}
    >
      <Icon
        className="mt-0.5 h-5 w-5 shrink-0"
        style={{ color: accentVar }}
        aria-hidden="true"
      />
      <p className="text-text flex-1 text-sm">{children}</p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fermer la notification"
          className="text-text-secondary shrink-0 transition-opacity hover:opacity-70"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
