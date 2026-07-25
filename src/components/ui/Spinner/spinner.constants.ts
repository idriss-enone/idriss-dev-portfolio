import type { SpinnerSize, SpinnerColor } from './spinner.types';

export const SPINNER_SIZES: Record<SpinnerSize, string> = {
  xs: 'h-3 w-3 border',
  sm: 'h-4 w-4 border-2',
  md: 'h-5 w-5 border-2',
  lg: 'h-8 w-8 border-3',
  xl: 'h-12 w-12 border-4',
};

export const SPINNER_COLORS: Record<SpinnerColor, string> = {
  current: 'border-current border-t-transparent',
  blue: 'border-blue-600 border-t-transparent',
  gray: 'border-gray-300 border-t-gray-600',
  white: 'border-white/30 border-t-white',
  red: 'border-red-600 border-t-transparent',
};

export const SPINNER_BASE_CLASSES = 'animate-spin rounded-full inline-block border-solid';
