import type { ReactNode } from 'react';

export type BadgeVariant = 'course-light' | 'course-dark' | 'schedule' | 'info' | 'warning';

interface BadgeProps {
  children: ReactNode;
  variant?: BadgeVariant;
  className?: string;
}

const VARIANT_CLASSES: Record<BadgeVariant, string> = {
  'course-light':
    'shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold bg-blue-100 text-[#1E4E8C]',
  'course-dark':
    'shrink-0 w-9 h-9 rounded-lg flex items-center justify-center text-xs font-bold bg-[#153E75] text-white',
  schedule: 'shrink-0 w-10 h-10 rounded-lg bg-white/15 flex items-center justify-center text-xs font-bold',
  info: 'shrink-0 rounded-full bg-blue-100 text-[#1E4E8C] text-[10px] font-semibold px-2 py-0.5',
  warning: 'rounded-full bg-amber-100 text-amber-700 text-[10px] font-semibold px-2 py-0.5',
};

/**
 * Reusable badge for course initial tags, schedule tags, and status pills.
 */
export function Badge({ children, variant = 'info', className = '' }: BadgeProps) {
  const classes = className ? `${VARIANT_CLASSES[variant]} ${className}` : VARIANT_CLASSES[variant];
  return <span className={classes}>{children}</span>;
}
