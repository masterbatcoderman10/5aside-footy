import * as React from 'react';
import Image from 'next/image';
import { cva, type VariantProps } from 'class-variance-authority';

import { cn } from '@/lib/utils';

const avatarVariants = cva(
  'inline-flex items-center justify-center overflow-hidden rounded-full bg-secondary text-secondary-foreground',
  {
    variants: {
      size: {
        sm: 'h-8 w-8 text-xs',
        md: 'h-10 w-10 text-sm',
        lg: 'h-14 w-14 text-base',
      },
    },
    defaultVariants: {
      size: 'md',
    },
  },
);

type AvatarImageProps = VariantProps<typeof avatarVariants> & {
  name?: string;
  src?: string | null;
  alt?: string;
  className?: string;
};

const getInitials = (name?: string) => {
  if (!name) return '??';
  const parts = name.trim().split(/\s+/);
  const initials = parts.slice(0, 2).map((part) => part[0]?.toUpperCase() ?? '');
  return initials.join('') || '??';
};

function AvatarImage({ name, src, alt, size, className }: AvatarImageProps) {
  const [hasError, setHasError] = React.useState(false);
  const label = alt ?? (name ? `${name} avatar` : 'avatar');

  return (
    <div
      className={cn(avatarVariants({ size }), 'relative', className)}
      role="img"
      aria-label={label}
    >
      {src && !hasError ? (
        <Image
          src={src}
          alt={alt ?? name ?? 'avatar'}
          fill
          sizes="100px"
          className="object-cover"
          onError={() => setHasError(true)}
          unoptimized
        />
      ) : (
        <span className="font-medium">{getInitials(name)}</span>
      )}
    </div>
  );
}

export { AvatarImage };
