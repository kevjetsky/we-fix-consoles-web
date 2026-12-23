'use client';

import Link from 'next/link';
import { ShieldCheck, Calendar, MousePointerClick } from 'lucide-react';
import { ServiceCard } from '@/components/ServiceCard';
import { LangToggle } from '@/components/LangToggle';
import { SiteHeader } from '@/components/SiteHeader';
import { bookingHref, categoriesOf, localCategory, localService, formatPrice } from '@/lib/services';
import { usePriceList } from '@/lib/use-price-list';
import { siteCopy } from '@/lib/site-copy';
import { useSiteLang } from '@/lib/site-lang';
import { container, primaryButton } from '@/lib/ui';
import { cn } from '@/lib/utils';

// Builds with a booking API (the beta preview and the live site) link to the
// online booking page; other builds keep the text button.
const BOOKING_ON = Boolean(process.env.NEXT_PUBLIC_BOOKING_API);

function FreeBadge({ label }: { label: string }) {
  return <div className="bg-green-100 dark:bg-green-900/30 text-green-700 dark:text-green-400 px-3 py-1 rounded-full text-sm font-bold">{label}</div>;
}

export default function Services() {
  const [lang, setLang] = useSiteLang();
  const t = siteCopy(lang);
  const categories = categoriesOf(usePriceList());
  return (
    <div className="relative flex min-h-screen w-full flex-col bg-background-light dark:bg-background-dark">
      <SiteHeader backHref="/" backLabel={lang === 'es' ? 'Volver' : 'Back'}>
        <LangToggle lang={lang} onChange={setLang} />
      </SiteHeader>

      <main className={cn(container, 'flex-1 flex flex-col pt-8 md:pt-14 pb-36')}>
        <div className="mb-8 md:mb-12 max-w-2xl">
          <h1 className="text-text-main dark:text-white text-4xl md:text-6xl font-extrabold leading-[1.05] tracking-tight">{t.servicesTitle}</h1>
          <p className="text-text-muted dark:text-slate-400 mt-3 md:mt-4 text-base md:text-lg">{t.servicesIntro}</p>
          {BOOKING_ON && (
            <p className="mt-4 inline-flex items-center gap-2 rounded-full bg-primary/10 dark:bg-blue-400/10 text-primary dark:text-blue-300 px-3.5 py-1.5 text-sm font-semibold">
              <MousePointerClick className="w-4 h-4" />
              {t.servicesTapHint}
            </p>
          )}
        </div>

        {categories.map((category) => {
          const words = localCategory(category, lang);
          return (
          <section key={category.id} className="mb-10 md:mb-14">
            <h2 className={`text-text-main dark:text-white text-xl md:text-2xl font-bold tracking-tight ${words.intro ? 'mb-1 md:mb-2' : 'mb-4 md:mb-5'}`}>{words.title}</h2>
            {words.intro && (
              <p className="text-text-muted dark:text-slate-400 text-sm md:text-base mb-4 md:mb-5">{words.intro}</p>
            )}
            <div className="grid gap-3 md:grid-cols-2 xl:grid-cols-3 md:gap-5">
              {category.services.map((service) => {
                const local = localService(service, lang);
                return (
                  <ServiceCard
                    key={service.id}
                    href={BOOKING_ON ? bookingHref(service, lang) ?? undefined : undefined}
                    icon={service.icon}
                    title={local.title}
                    description={local.description}
                    price={service.price === 0 ? <FreeBadge label={t.free} /> : formatPrice(service.price)}
                    turnaround={local.turnaround}
                    showTax={service.price > 0}
                    taxLabel={t.tax}
                    titleTruncate={false}
                    descriptionHighlight={service.highlight}
                  />
                );
              })}
            </div>
          </section>
          );
        })}

        <div className="flex gap-4 p-5 md:p-6 bg-primary/5 dark:bg-primary/10 rounded-2xl border border-primary/20">
          <span className="icon-pop flex size-11 shrink-0 items-center justify-center rounded-xl bg-primary text-white border-b-[3px] border-primary-dark">
            <ShieldCheck className="w-6 h-6" />
          </span>
          <div>
            <h3 className="font-sans text-text-main dark:text-white text-lg font-bold">{t.warrantyTitle}</h3>
            <p className="mt-1 text-sm text-slate-600 dark:text-slate-400 leading-relaxed">
              {t.warrantyText}
            </p>
          </div>
        </div>
      </main>

      <div className="fixed bottom-0 left-0 right-0 w-full p-4 md:p-8 bg-gradient-to-t from-background-light via-background-light to-transparent dark:from-background-dark dark:via-background-dark pt-12 pointer-events-none z-40 flex justify-center">
        {BOOKING_ON ? (
          <Link href="/book" className={cn(primaryButton, 'pointer-events-auto max-w-sm')}>
            <Calendar className="w-5 h-5" />
            {t.bookAppointment}
          </Link>
        ) : (
          <a href="sms:+13466674364?body=Hi!%20I%20would%20like%20to%20book%20an%20appointment%20for%20a%20console%20repair." className={cn(primaryButton, 'pointer-events-auto max-w-sm')}>
            <Calendar className="w-5 h-5" />
            {t.bookAppointment}
          </a>
        )}
      </div>
    </div>
  );
}
