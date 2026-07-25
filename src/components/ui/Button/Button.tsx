import React from 'react';
import type { ButtonProps } from './button.types';
import { ICON_SIZE } from './button.constants';
import { Spinner } from '../Spinner';
import { baseStyles, sizeStyles, variantStyles, fullWidthStyles } from './button.styles';

export const Button: React.FC<ButtonProps> = ({
  type = 'button',
  variant = 'primary',
  size = 'md',
  isLoading = false,
  fullWidth = false,
  leftIcon: LeftIcon,
  rightIcon: RightIcon,
  children,
  disabled,
  className = '',
  ...props
}) => {
  const isDisabled = disabled || isLoading;
  const computedClassName = [
    baseStyles,
    variantStyles[variant],
    sizeStyles[size],
    fullWidth ? fullWidthStyles : '',
    className,
  ]
    .join(' ')
    .trim();

  /**  */
  const iconSize = ICON_SIZE[size];

  return (
    <button
      className={computedClassName}
      type={type}
      disabled={isDisabled}
      aria-disabled={isDisabled}
      aria-busy={isLoading}
      {...props}
    >
      {isLoading && (
        <span className="absolute inset-0 flex items-center justify-center text-current">
          <Spinner />
        </span>
      )}
      {LeftIcon && !isLoading && (
        <LeftIcon
          size={iconSize}
          className="flex shrink-0 items-center"
          aria-hidden="true"
        />
      )}
      <span className={isLoading ? 'invisible' : ''}>{children}</span>
      {RightIcon && !isLoading && (
        <RightIcon
          size={iconSize}
          className="flex shrink-0 items-center"
          aria-hidden="true"
        />
      )}
    </button>
  );
};
