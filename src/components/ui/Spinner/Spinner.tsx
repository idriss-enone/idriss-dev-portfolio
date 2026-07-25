import React from 'react';
import { SPINNER_BASE_CLASSES, SPINNER_SIZES, SPINNER_COLORS } from './spinner.constants';
import type { SpinnerProps } from './spinner.types';

export const Spinner: React.FC<SpinnerProps> = ({
  size = 'md',
  color = 'gray',
  label = 'Chargement...',
  className = '',
  ...props
}) => {
  const computerClassName =
    `${SPINNER_BASE_CLASSES} ${SPINNER_SIZES[size]} ${SPINNER_COLORS[color]} ${className}`.trim();

  return (
    <span role="status" {...props} className={computerClassName}>
      <span className="sr-only" aria-live="polite">
        {label}
      </span>
    </span>
  );
};
