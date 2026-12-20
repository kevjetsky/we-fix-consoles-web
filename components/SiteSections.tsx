'use client';

import Link from 'next/link';
import { ArrowRight, MapPin, Plus, Quote, Star } from 'lucide-react';
import { SERVICE_CITIES } from '@/lib/areas';
import { GOOGLE_RATING, REVIEW_QUOTES } from '@/lib/reviews';
import { siteCopy } from '@/lib/site-copy';
import type { Lang } from '@/lib/site-lang';
import { card, container, sectionTitle } from '@/lib/ui';
import { cn } from '@/lib/utils';

const sectionClass = cn(container, 'py-10 md:py-16');
// Areas and FAQ: the heading on the left, the content on the right (stacked on a phone).
const splitClass = 'grid gap-6 md:grid-cols-[minmax(0,1fr)_minmax(0,2fr)] md:gap-12';

// The Google rating, a real quote or two, and a link to every review.
export function ReviewsSection({ lang }: { lang: Lang }) {
  const t = siteCopy(lang);
  return (
    <section className={sectionClass}>
      <h2 className={cn(sectionTitle, 'mb-6 md:mb-8')}>{t.reviewsTitle}</h2>
      <div className="grid gap-4 md:grid-cols-[minmax(0,5fr)_minmax(0,7fr)] md:gap-5">
        <div className={cn(card, 'p-6 md:p-8 flex flex-col')}>
          <div className="flex items-end gap-3">
            <span className="text-6xl md:text-7xl font-extrabold leading-none tracking-tight text-text-main dark:text-white">{GOOGLE_RATING.stars}</span>
            <div className="flex pb-1.5 text-amber-400" aria-hidden="true">
              {[0, 1, 2, 3, 4].map((i) => (
                <Star key={i} className="w-5 h-5 fill-current" />
              ))}
            </div>
          </div>
          <p className="mt-4 font-semibold text-text-main dark:text-white">{t.reviewsSummary(GOOGLE_RATING.stars, GOOGLE_RATING.count)}</p>
          <p className="mt-2 text-sm leading-relaxed text-text-muted dark:text-slate-400">{t.reviewsThemes}</p>
          <a
            href={GOOGLE_RATING.url}
            target="_blank"
            rel="noopener noreferrer"
            className="group mt-auto pt-6 inline-flex items-center gap-1 font-semibold text-primary hover:text-primary-dark dark:text-blue-400 dark:hover:text-blue-300"
          >
            {t.reviewsAll}
            <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
          </a>
        </div>
        <div className="grid gap-4">
          {REVIEW_QUOTES.map((quote) => (
            <figure key={quote.name} className={cn(card, 'p-6 md:p-8 flex flex-col')}>
              <Quote className="w-8 h-8 text-primary/25 fill-primary/10" aria-hidden="true" />
              {/* Customers' own words, so never translated. */}
              <blockquote lang="en" className="mt-3 text-2xl md:text-3xl font-bold leading-snug tracking-tight text-text-main dark:text-white">
                &ldquo;{quote.text}&rdquo;
              </blockquote>
              <figcaption className="mt-auto pt-6 flex items-center gap-3 text-sm text-text-muted dark:text-slate-400">
                <span className="flex size-9 items-center justify-center rounded-full bg-primary/10 font-display font-bold text-primary" aria-hidden="true">
                  {quote.name.charAt(0)}
                </span>
                <span>
                  <span className="font-semibold text-text-main dark:text-white">{quote.name}</span> · Google
                </span>
              </figcaption>
            </figure>
          ))}
        </div>
      </div>
    </section>
  );
}

// Questions people would otherwise call or text about. <details> needs no script.
export function FaqSection({ lang }: { lang: Lang }) {
  const t = siteCopy(lang);
  return (
    <section className={sectionClass}>
      <div className={splitClass}>
        <h2 className={sectionTitle}>{t.faqTitle}</h2>
        <div className="space-y-3">
          {t.faq.map((item) => (
            <details key={item.q} className={cn(card, 'group px-5 py-4 md:px-6 md:py-5 open:border-primary/40 transition-colors')}>
              <summary className="flex cursor-pointer list-none items-center justify-between gap-4 font-display text-base md:text-lg font-semibold text-text-main dark:text-white [&::-webkit-details-marker]:hidden">
                {item.q}
                <span className="flex size-8 shrink-0 items-center justify-center rounded-full bg-slate-100 dark:bg-slate-700 text-text-main dark:text-white group-open:bg-primary group-open:text-white transition-colors">
                  <Plus className="w-4 h-4 transition-transform group-open:rotate-45" />
                </span>
              </summary>
              <p className="mt-3 pr-12 text-[15px] leading-relaxed text-text-muted dark:text-slate-400">{item.a}</p>
            </details>
          ))}
        </div>
      </div>
    </section>
  );
}

// The cities in the service area, with the booking page's address check.
export function AreasSection({ lang, bookingOn }: { lang: Lang; bookingOn: boolean }) {
  const t = siteCopy(lang);
  return (
    <section className={sectionClass}>
      <div className={splitClass}>
        <div>
          <h2 className={sectionTitle}>{t.areasTitle}</h2>
          <p className="mt-3 text-text-muted dark:text-slate-400">{t.areasText}</p>
        </div>
        <div>
          {/* A plain list in columns: no borders or fills, so no city looks like
              a button to tap. */}
          <ul className="grid grid-cols-2 sm:grid-cols-3 lg:grid-cols-4 gap-x-4 gap-y-3">
            {SERVICE_CITIES.map((city) => (
              <li key={city} className="flex items-center gap-2 text-[15px] font-medium text-text-main dark:text-white">
                <MapPin className="w-4 h-4 shrink-0 text-primary dark:text-blue-400" />
                {city}
              </li>
            ))}
          </ul>
          {bookingOn && (
            <div className="mt-6 flex flex-col sm:flex-row sm:items-center gap-3 rounded-2xl border border-primary/20 bg-primary/5 dark:bg-primary/10 p-4 md:px-5">
              <p className="flex-1 text-sm text-text-main dark:text-slate-300">{t.areasCheck}</p>
              <Link href="/book" className="group inline-flex shrink-0 items-center gap-1 font-semibold text-primary hover:text-primary-dark dark:text-blue-400 dark:hover:text-blue-300">
                {t.areasButton}
                <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
              </Link>
            </div>
          )}
        </div>
      </div>
    </section>
  );
}
