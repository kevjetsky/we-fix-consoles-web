import Link from 'next/link';
import { ArrowLeft } from 'lucide-react';
import { ChristmasLights } from '@/components/Christmas';
import { container, iconButton } from '@/lib/ui';
import { cn } from '@/lib/utils';

// The bar on top of every page but booking: the name in plain text (home link;
// there is no official logo, so none is drawn), an optional
// back button, and whatever the page puts on the right (the language switch).
export function SiteHeader({
  backHref,
  backLabel = 'Back',
  children,
}: {
  backHref?: string;
  backLabel?: string;
  children?: React.ReactNode;
}) {
  return (
    <>
      <header className="sticky top-0 z-40 bg-white/85 dark:bg-slate-900/85 backdrop-blur-md border-b border-slate-200 dark:border-slate-800">
        <div className={cn(container, 'flex items-center gap-2 h-16')}>
          {backHref && (
            <Link href={backHref} aria-label={backLabel} className={cn(iconButton, '-ml-2')}>
              <ArrowLeft className="w-5 h-5" />
            </Link>
          )}
          <Link href="/" className="min-w-0 truncate font-display text-[17px] font-extrabold tracking-tight text-text-main dark:text-white hover:text-primary transition-colors">
            WE FIX CONSOLES
          </Link>
          <div className="ml-auto flex items-center gap-2">{children}</div>
        </div>
      </header>
      <ChristmasLights />
    </>
  );
}
