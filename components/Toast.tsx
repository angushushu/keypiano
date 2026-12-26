import React from 'react';
import { AlertTriangle, X, Info } from 'lucide-react';

export type ToastVariant = 'warning' | 'error' | 'info';

export interface ToastProps {
  message: string;
  variant: ToastVariant;
  onDismiss: () => void;
  /** Localized accessible name for the dismiss button. */
  dismissLabel: string;
}

const iconColor: Record<ToastVariant, string> = {
  warning: 'text-[color:var(--kp-played)]',
  error: 'text-[color:var(--kp-rec)]',
  info: 'text-[color:var(--kp-text-muted)]',
};

const Toast: React.FC<ToastProps> = ({ message, variant, onDismiss, dismissLabel }) => (
  <div
    role="alert"
    className="kp-sheet kp-sheet--note absolute top-16 left-1/2 -translate-x-1/2 z-50 animate-fade-in-down max-w-[min(90vw,28rem)]"
  >
    {variant === 'info' ? (
      <Info className={`w-4 h-4 shrink-0 ${iconColor[variant]}`} aria-hidden />
    ) : (
      <AlertTriangle className={`w-4 h-4 shrink-0 ${iconColor[variant]}`} aria-hidden />
    )}
    <span className="text-xs font-semibold">{message}</span>
    <button
      type="button"
      onClick={onDismiss}
      className="ml-1 shrink-0 p-1 opacity-60 hover:opacity-100"
      aria-label={dismissLabel}
    >
      <X className="w-3 h-3" />
    </button>
  </div>
);

export default Toast;
