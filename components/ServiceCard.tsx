import { ArrowRight, LucideIcon } from 'lucide-react';
import React from 'react';
import Link from 'next/link';
import { iconTile, tag, tile } from '@/lib/ui';
import { cn } from '@/lib/utils';

interface ServiceCardProps {
  icon: LucideIcon;
  title: string;
  description: string;
  price: string | React.ReactNode;
  turnaround: string;
  titleTruncate?: boolean;
  descriptionHighlight?: boolean;
  descriptionTruncate?: boolean;
  showTax?: boolean;
  /** "+tax", or the visitor's language. */
  taxLabel?: string;
  href?: string;
}

// On a phone a repair is one row: icon, words, then price over turnaround.
// From md up it stands as a card: icon and turnaround on top, the words, then
// the price (and an arrow when it opens booking) at the bottom. One grid, so
// the pieces only move, never repeat.
export function ServiceCard({
  icon: Icon,
  title,
  description,
  price,
  turnaround,
  titleTruncate = true,
  descriptionHighlight = false,
  descriptionTruncate = false,
  showTax = true,
  taxLabel = '+tax',
  href
}: ServiceCardProps) {
  const content = (
    <>
      <div className={cn(iconTile, 'icon-pop col-start-1 row-start-1 row-span-2 md:row-span-1 group-hover:bg-primary group-hover:text-white transition-colors')}>
        <Icon className="icon-jump w-6 h-6" />
      </div>
      <div className="col-start-2 row-start-1 row-span-2 min-w-0 flex flex-col text-left md:col-start-1 md:col-span-2 md:row-start-2 md:row-span-1">
        <h3 className={cn('text-slate-900 dark:text-slate-100 text-base md:text-lg font-bold leading-snug', titleTruncate && 'max-md:truncate')}>
          {title}
        </h3>
        <p className={cn('mt-0.5 md:mt-1 text-[13px] md:text-sm', descriptionHighlight ? 'text-primary font-semibold' : 'text-slate-500 dark:text-slate-400', descriptionTruncate && 'max-md:truncate')}>
          {description}
        </p>
      </div>
      <div className="col-start-3 row-start-1 self-end justify-self-end flex items-baseline gap-1 md:col-start-1 md:row-start-3 md:self-center md:justify-self-start">
        {typeof price === 'string' ? (
          <span className="text-slate-900 dark:text-slate-100 text-base md:text-xl font-extrabold">{price}</span>
        ) : (
          price
        )}
        {showTax && (
          <span className="text-[11px] font-medium text-slate-400 dark:text-slate-500">{taxLabel}</span>
        )}
      </div>
      <span className={cn(tag, 'col-start-3 row-start-2 self-start justify-self-end mt-1 md:mt-0 md:col-start-2 md:row-start-1 md:self-center')}>
        {turnaround}
      </span>
      {href && (
        <ArrowRight className="hidden md:block col-start-2 row-start-3 self-center justify-self-end w-5 h-5 text-slate-300 dark:text-slate-600 group-hover:text-primary group-hover:translate-x-0.5 transition-all" />
      )}
    </>
  );

  const containerClasses = cn(
    tile,
    'group grid grid-cols-[auto_minmax(0,1fr)_auto] items-center gap-x-4 p-4',
    'md:grid-cols-[minmax(0,1fr)_auto] md:grid-rows-[auto_1fr_auto] md:gap-y-4 md:p-5',
  );

  if (href) {
    return (
      <Link href={href} className={containerClasses}>
        {content}
      </Link>
    );
  }

  return (
    <div className={containerClasses}>
      {content}
    </div>
  );
}
