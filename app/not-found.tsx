import Link from 'next/link';
import { SiteFooter } from '@/components/SiteFooter';
import { SiteHeader } from '@/components/SiteHeader';
import { siteCopy } from '@/lib/site-copy';
import { container, primaryButton, secondaryButton, tag } from '@/lib/ui';
import { cn } from '@/lib/utils';

// A mistyped or old link: the site's own header and footer, and a way back,
// instead of a bare "could not be found". English, like the blog, with one line
// in Spanish.
const t = siteCopy('en');

export const metadata = {
  title: 'Page not found',
  robots: { index: false },
};

export default function NotFound() {
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <SiteHeader />
      <main className={cn(container, 'flex-1 py-16 md:py-24')}>
        <span className={tag}>404</span>
        <h1 className="mt-4 text-4xl md:text-6xl font-extrabold tracking-tight text-text-main dark:text-white">
          This page isn&apos;t here.
        </h1>
        <p className="mt-4 max-w-lg text-text-muted dark:text-slate-400 md:text-lg">
          The link may be old or mistyped. Head back home, or go straight to our repairs and prices.
        </p>
        <p lang="es" className="mt-1 max-w-lg text-sm text-text-muted dark:text-slate-400">
          Esta página no existe. Vuelva al inicio o vea nuestras reparaciones y precios.
        </p>
        <div className="mt-8 grid gap-3 sm:grid-cols-2 sm:max-w-lg">
          <Link href="/" className={primaryButton}>
            Go to the home page
          </Link>
          <Link href="/services" className={secondaryButton}>
            Repairs and prices
          </Link>
        </div>
      </main>
      <SiteFooter textUs={t.footerText} rights={t.rights} />
    </div>
  );
}
