/**
 * Variantes disponibles pour le composant Button.
 */
export const BUTTON_VARIANTS = Object.freeze({
  primary: 'primary',
  secondary: 'secondary',
  outline: 'outline',
  ghost: 'ghost',
  danger: 'danger',
  success: 'success',
} as const);

/**
 * Tailles disponibles pour le composant Button.
 */

export const BUTTON_SIZES = Object.freeze({
  sm: 'sm',
  md: 'md',
  lg: 'lg',
} as const);

/**
 * Type HTML du bouton.
 */
export const BUTTON_TYPES = Object.freeze({
  button: 'button',
  submit: 'submit',
  reset: 'reset',
} as const);

export const SPINNER_SIZE_MAP = Object.freeze({
  sm: 'sm',
  md: 'md',
  lg: 'lg',
} as const);

// Tailles des icones Lucide selon la taille du bouton
export const ICON_SIZE = Object.freeze({
  sm: 14,
  md: 16,
  lg: 18,
} as const);
