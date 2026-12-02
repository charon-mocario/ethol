import type { ReactNode } from 'react';

interface SectionHeaderProps {
  icon: ReactNode;
  title: string;
  link?: string;
  linkHref?: string;
  rightAction?: ReactNode;
  variant?: 'default' | 'inverted';
  className?: string;
}

/**
 * Reusable section header with leading icon, title, and optional right action.
 */
export function SectionHeader({
  icon,
  title,
  link,
  linkHref = '#',
  rightAction,
  variant = 'default',
  className = 'mb-3',
}: SectionHeaderProps) {
  const actionNode =
    rightAction ??
    (link ? (
      <a href={linkHref} className="text-xs font-medium text-[#1E4E8C] hover:underline">
        {link} &gt;
      </a>
    ) : null);

  const isInverted = variant === 'inverted';

  return (
    <div className={`flex items-center justify-between ${className}`}>
      <div className={`flex items-center gap-2 ${isInverted ? '' : 'text-[#153E75]'}`}>
        {icon}
        <h2 className={`text-sm font-bold ${isInverted ? '' : 'text-slate-800'}`}>{title}</h2>
      </div>
      {actionNode}
    </div>
  );
}
