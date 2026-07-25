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
  const textVar = isSuccess ? 'var(--success)' : 'var(--danger)';
  const bgVar = isSuccess ? 'var(--success-bg)' : 'var(--danger-bg)';
  const borderVar = isSuccess ? 'var(--success-border)' : 'var(--danger-border)';

  return (
    <div
      // Une erreur mérite une annonce immédiate (assertive), un succès peut
      // attendre la prochaine pause de lecture de l'utilisateur (polite)
      role={isSuccess ? 'status' : 'alert'}
      aria-live={isSuccess ? 'polite' : 'assertive'}
      className="flex items-start gap-3 rounded-lg border px-4 py-3"
      style={{ background: bgVar, borderColor: borderVar }}
    >
      <Icon
        className="mt-0.5 h-5 w-5 shrink-0"
        style={{ color: textVar }}
        aria-hidden="true"
      />
      <p className="flex-1 text-sm" style={{ color: textVar }}>
        {children}
      </p>
      {onDismiss && (
        <button
          type="button"
          onClick={onDismiss}
          aria-label="Fermer la notification"
          style={{ color: textVar }}
          className="shrink-0 opacity-70 transition-opacity hover:opacity-100"
        >
          <X className="h-4 w-4" aria-hidden="true" />
        </button>
      )}
    </div>
  );
}
