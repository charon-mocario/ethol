import type { ReactNode } from 'react';

export type CardVariant = 'white' | 'navy';

interface CardProps {
  children: ReactNode;
  variant?: CardVariant;
  as?: 'div' | 'article' | 'section';
  className?: string;
}

const VARIANT_CLASSES: Record<CardVariant, string> = {
  white: 'bg-white rounded-xl border border-slate-200/80',
  navy: 'bg-[#153E75] text-white rounded-xl',
};

/**
 * Base card container supporting white and ETHOL navy (#153E75) variants.
 */
export function Card({ children, variant = 'white', as: Component = 'div', className = '' }: CardProps) {
  const classes = className ? `${VARIANT_CLASSES[variant]} ${className}` : VARIANT_CLASSES[variant];
  return <Component className={classes}>{children}</Component>;
}
