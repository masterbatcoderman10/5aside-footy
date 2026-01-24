import * as React from 'react';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const typographyVariants = cva('text-foreground', {
  variants: {
    variant: {
      display: 'text-[2.25rem] font-bold leading-tight',
      h1: 'text-[1.75rem] font-bold leading-tight',
      h2: 'text-[1.375rem] font-semibold leading-snug',
      h3: 'text-[1.125rem] font-semibold leading-snug',
      h4: 'text-base font-semibold leading-snug',
      body: 'text-base font-normal leading-relaxed',
      caption: 'text-sm font-medium text-muted-foreground',
      micro: 'text-xs font-medium text-muted-foreground',
      label: 'text-sm font-medium text-foreground',
    },
  },
  defaultVariants: {
    variant: 'body',
  },
});

type TypographyVariant = NonNullable<VariantProps<typeof typographyVariants>['variant']>;

type TypographyProps = React.AllHTMLAttributes<HTMLElement> &
  VariantProps<typeof typographyVariants> & {
    as?: React.ElementType;
  };

const defaultElements: Record<TypographyVariant, React.ElementType> = {
  display: 'h1',
  h1: 'h1',
  h2: 'h2',
  h3: 'h3',
  h4: 'h4',
  body: 'p',
  caption: 'span',
  micro: 'span',
  label: 'label',
};

function Typography({ as, variant = 'body', className, ...props }: TypographyProps) {
  const Component = as ?? defaultElements[variant || 'body'];

  return <Component className={cn(typographyVariants({ variant }), className)} {...props} />;
}

export { Typography, typographyVariants };
