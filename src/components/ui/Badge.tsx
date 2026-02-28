'use client';

import { clsx } from 'clsx';
import { ReactNode } from 'react';

type BadgeVariant =
  | 'default'
  | 'primary'
  | 'success'
  | 'info'
  | 'warning'
  | 'danger'
  | 'mint'
  | 'near-mint'
  | 'excellent'
  | 'good'
  | 'fair';

interface BadgeProps {
  variant?: BadgeVariant;
  children: ReactNode;
  className?: string;
  size?: 'sm' | 'md';
  pulse?: boolean;
}

const variantStyles: Record<BadgeVariant, string> = {
  default: 'bg-card-surface text-foreground-muted border-border',
  primary: 'bg-primary/15 text-primary border-primary/30',
  success: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  info: 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  warning: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  danger: 'bg-red-500/15 text-red-400 border-red-500/30',
  mint: 'bg-emerald-500/15 text-emerald-400 border-emerald-500/30',
  'near-mint': 'bg-blue-500/15 text-blue-400 border-blue-500/30',
  excellent: 'bg-cyan-500/15 text-cyan-400 border-cyan-500/30',
  good: 'bg-amber-500/15 text-amber-400 border-amber-500/30',
  fair: 'bg-orange-500/15 text-orange-400 border-orange-500/30',
};

export default function Badge({
  variant = 'default',
  children,
  className,
  size = 'sm',
  pulse = false,
}: BadgeProps) {
  return (
    <span
      className={clsx(
        'inline-flex items-center font-medium border rounded-full whitespace-nowrap',
        size === 'sm' ? 'px-2 py-0.5 text-[10px] tracking-wide uppercase' : 'px-3 py-1 text-xs',
        variantStyles[variant],
        pulse && 'badge-pulse',
        className
      )}
    >
      {children}
    </span>
  );
}
