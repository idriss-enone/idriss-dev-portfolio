export const baseStyles = `
inline-flex
items-center
justify-center
gap-2
rounded-md
font-mono
transition-all
duration-200
select-none
whitespace-nowrap
cursor-pointer
 relative
focus-visible:outline-none
focus-visible:ring-2
focus-visible:ring-accent-primary
focus-visible:ring-offset-2
focus-visible:ring-offset-bg
disabled:cursor-not-allowed
disabled:pointer-events-none
disabled:opacity-50

`;

/**
 * Styles des variantes.
 */
export const variantStyles = {
  primary: `
    bg-accent-cta
    text-on-cta
    hover:scale-[1.02]
    hover:shadow-[0_0_24px_-4px_var(--accent-cta)]
    `,
  secondary: `
    bg-surface
    text-text
    border
    border-border
    hover:bg-text/5 
    `,

  outline: `
    border
    border-border
    bg-transparent
    text-text
    hover:bg-text/5
   
    `,

  ghost: `
    text-text
    hover:bg-text/5
  `,

  danger: `
    bg-danger
    text-white
    hover:opacity-90
  `,

  success: `
    bg-success
    text-white
    hover:opacity-90
  `,
};

/**
 * Tailles.
 */
export const sizeStyles = {
  sm: 'h-9 px-3 text-sm',
  md: 'h-11 px-5 text-sm',
  lg: 'h-12 px-6 text-base',
};

export const fullWidthStyles = ' w-full  ';
