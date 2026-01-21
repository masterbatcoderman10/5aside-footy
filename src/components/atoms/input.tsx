import * as React from 'react';

import { cn } from '@/lib/utils';

type InputProps = React.InputHTMLAttributes<HTMLInputElement> & {
  hasError?: boolean;
};

const Input = React.forwardRef<HTMLInputElement, InputProps>(
  ({ className, type = 'text', hasError = false, ...props }, ref) => (
    <input
      ref={ref}
      type={type}
      data-error={hasError ? 'true' : 'false'}
      aria-invalid={hasError || undefined}
      className={cn(
        'h-11 w-full rounded-xl border border-input bg-transparent px-3 text-sm text-foreground placeholder:text-muted-foreground transition-colors',
        'focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-ring focus-visible:ring-offset-2 focus-visible:ring-offset-background',
        'disabled:cursor-not-allowed disabled:opacity-50',
        'data-[error=true]:border-rose-700 data-[error=true]:focus-visible:ring-rose-700',
        className,
      )}
      {...props}
    />
  ),
);

Input.displayName = 'Input';

export { Input };
