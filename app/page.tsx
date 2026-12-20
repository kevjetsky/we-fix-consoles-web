'use client';

import Link from 'next/link';
import { ArrowRight, CalendarCheck, MessageSquare, ShieldCheck, Truck, Banknote, Cable, Droplets, Sparkles } from 'lucide-react';
import { ServiceCard } from '@/components/ServiceCard';
import { GoogleReviewButton } from '@/components/GoogleReviewButton';
import { LangToggle } from '@/components/LangToggle';
import { SiteHeader } from '@/components/SiteHeader';
import { SiteFooter } from '@/components/SiteFooter';
import { AreasSection, FaqSection, ReviewsSection } from '@/components/SiteSections';
import { bookingHref, getService, formatPrice } from '@/lib/services';
import { siteCopy } from '@/lib/site-copy';
import { useSiteLang } from '@/lib/site-lang';
import { card, container, panel, primaryButton, secondaryButton, sectionTitle } from '@/lib/ui';
import { cn } from '@/lib/utils';

// Builds with a booking API (the beta preview and the live site) link to the
// online booking page; other builds keep the text button.
const BOOKING_ON = Boolean(process.env.NEXT_PUBLIC_BOOKING_API);

// The white button on the blue panel at the bottom.
const ctaButton =
  'group inline-flex w-full md:w-auto md:px-10 h-14 items-center justify-center gap-2 rounded-2xl bg-white text-primary font-bold text-base border-b-4 border-blue-200 hover:bg-blue-50 active:translate-y-0.5 active:border-b-2 transition-[transform,border-width,background-color] duration-100';

export default function Home() {
  const [lang, setLang] = useSiteLang();
  const t = siteCopy(lang);
  // A popular repair opens booking with that service picked (or the price list
  // in builds without booking).
  const repairHref = (id: string) => (BOOKING_ON ? bookingHref(getService(id), lang) ?? '/services' : '/services');
  const sameDay = lang === 'es' ? 'Mismo día' : 'Same Day';

  // The three promises, beside the headline on a wide screen, under it on a phone.
  // Keyed by id, not by the words: a language switch must keep the same rows,
  // or the new ones miss their pop-in and stay invisible.
  const promises = [
    { id: 'door', icon: Truck, title: t.trustDoor, text: t.trustDoorText, tone: 'bg-green-100 dark:bg-green-900/30 text-green-600 dark:text-green-400' },
    { id: 'warranty', icon: ShieldCheck, title: t.trustWarranty, text: t.trustWarrantyText, tone: 'bg-blue-100 dark:bg-blue-900/30 text-blue-600 dark:text-blue-400' },
    { id: 'no-fee', icon: Banknote, title: t.trustNoFee, text: t.trustNoFeeText, tone: 'bg-purple-100 dark:bg-purple-900/30 text-purple-600 dark:text-purple-400' },
  ];

  return (
    <>
      <SiteHeader>
        <LangToggle lang={lang} onChange={setLang} />
      </SiteHeader>

      <main className="flex-1 w-full">
        <section className="relative w-full">
          <div aria-hidden="true" className="absolute inset-0 bg-dots dark:[--dots:rgb(51_65_85/0.55)] [mask-image:linear-gradient(to_bottom,black_20%,transparent_95%)]" />
          <div className={cn(container, 'relative pt-10 pb-14 md:pt-20 md:pb-24 grid gap-10 lg:grid-cols-[minmax(0,1.35fr)_minmax(0,1fr)] lg:gap-12 lg:items-center')}>
            <div>
              <div className="inline-flex items-center gap-2 rounded-full bg-primary/10 dark:bg-blue-400/10 text-primary dark:text-blue-300 px-3.5 py-1.5 text-sm font-semibold">
                <Truck className="icon-pop-now [--pop-delay:0.15s] w-4 h-4" />
                {t.heroBadge}
              </div>
              <h1 className="mt-6 text-[44px] leading-[0.95] sm:text-6xl lg:text-[64px] xl:text-7xl font-extrabold tracking-tight text-text-main dark:text-white">
                WE FIX CONSOLES
                <br />
                <span className="bg-gradient-to-r from-primary to-cyan-400 bg-clip-text text-transparent">{t.heroLine}</span>
              </h1>
              <p className="mt-6 max-w-xl text-base md:text-lg leading-relaxed text-text-muted dark:text-slate-400">{t.heroText}</p>
              <div className="mt-8 flex flex-col sm:flex-row gap-3 max-w-md sm:max-w-none">
                {/* Booking is the main action wherever the build can book. */}
                {BOOKING_ON ? (
                  <>
                    <Link href="/book" className={cn(primaryButton, 'sm:w-auto sm:px-8')}>
                      <CalendarCheck className="w-5 h-5" />
                      {t.bookOnline}
                    </Link>
                    <Link href="/services" className={cn(secondaryButton, 'group sm:w-auto sm:px-8')}>
                      {t.viewServices}
                      <ArrowRight className="w-5 h-5 text-primary transition-transform group-hover:translate-x-0.5" />
                    </Link>
                  </>
                ) : (
                  <>
                    <Link href="/services" className={cn(primaryButton, 'sm:w-auto sm:px-8')}>
                      {t.viewServices}
                      <ArrowRight className="w-5 h-5" />
                    </Link>
                    <a href="sms:+13466674364?body=Hi!%20I'd%20like%20a%20repair%20quote.%20My%20console%20is%20a%20[Console%20Model]%20and%20the%20problem%20is%20[Describe%20Issue]." className={cn(secondaryButton, 'sm:w-auto sm:px-8')}>
                      <MessageSquare className="w-5 h-5 text-primary" />
                      {t.smsQuote}
                    </a>
                  </>
                )}
              </div>
              <GoogleReviewButton label={t.rateUs} className="mt-6" />
            </div>

            <ul className={cn(card, 'divide-y divide-slate-200 dark:divide-slate-700')}>
              {promises.map(({ id, icon: Icon, title, text, tone }) => (
                <li key={id} className="group flex items-start gap-4 p-5 md:p-6">
                  <span className={cn('icon-pop flex size-11 shrink-0 items-center justify-center rounded-xl', tone)}>
                    <Icon className="icon-jump w-6 h-6" />
                  </span>
                  <div>
                    <h2 className="font-sans text-lg font-bold text-text-main dark:text-white">{title}</h2>
                    <p className="mt-0.5 text-sm leading-relaxed text-text-muted dark:text-slate-400">{text}</p>
                  </div>
                </li>
              ))}
            </ul>
          </div>
        </section>

        <section className={cn(container, 'py-10 md:py-16')}>
          <div className="flex items-end justify-between gap-4 mb-6 md:mb-8">
            <h2 className={sectionTitle}>{t.popular}</h2>
            <Link href="/services" className="group inline-flex shrink-0 items-center gap-1 text-primary text-sm md:text-base font-semibold hover:text-primary-dark dark:text-blue-400 dark:hover:text-blue-300">
              {t.viewAll}
              <ArrowRight className="w-4 h-4 transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
          <div className="grid gap-3 md:grid-cols-3 md:gap-5">
            <ServiceCard
              href={repairHref('hdmi-port')}
              icon={Cable}
              title={t.popularHdmi}
              description={t.popularHdmiText}
              price={formatPrice(getService('hdmi-port').price)}
              turnaround={sameDay}
              taxLabel={t.tax}
              titleTruncate={false}
              descriptionTruncate
            />

            <ServiceCard
              href={repairHref('deep-clean-liquid-metal')}
              icon={Droplets}
              title={t.popularLiquidMetal}
              description={t.popularLiquidMetalText}
              price={formatPrice(getService('deep-clean-liquid-metal').price)}
              turnaround={sameDay}
              taxLabel={t.tax}
              titleTruncate={false}
              descriptionTruncate
            />

            <ServiceCard
              href={repairHref('deep-clean')}
              icon={Sparkles}
              title={t.popularClean}
              description={t.popularCleanText}
              price={formatPrice(getService('deep-clean').price)}
              turnaround={sameDay}
              taxLabel={t.tax}
              titleTruncate={false}
              descriptionTruncate
            />
          </div>
        </section>

        <div className="w-full bg-background-light dark:bg-background-dark border-y border-slate-200 dark:border-slate-800">
          <ReviewsSection lang={lang} />
        </div>
        <AreasSection lang={lang} bookingOn={BOOKING_ON} />
        <FaqSection lang={lang} />

        <section className={cn(container, 'py-6 md:py-8')}>
          <div className={cn(panel, 'p-6 md:p-10 flex flex-col md:flex-row md:items-center gap-6 md:gap-10')}>
            <div className="flex-1">
              <h2 className="text-2xl md:text-3xl font-bold tracking-tight text-text-main dark:text-white">{t.blogTitle}</h2>
              <p className="mt-2 text-text-muted dark:text-slate-400 md:text-lg">{t.blogText}</p>
            </div>
            <Link href="/blog" className={cn(secondaryButton, 'group md:w-auto md:px-8 shrink-0')}>
              {t.blogButton}
              <ArrowRight className="w-5 h-5 text-primary transition-transform group-hover:translate-x-0.5" />
            </Link>
          </div>
        </section>

        <section className={cn(container, 'py-10 md:py-16')}>
          <div className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-primary to-blue-700 px-6 py-12 md:p-16 text-white text-center">
            <div aria-hidden="true" className="absolute inset-0 bg-dots [--dots:rgb(255_255_255/0.16)]" />
            <div className="relative">
              <h2 className="text-3xl md:text-5xl font-extrabold tracking-tight">{t.ctaTitle}</h2>
              <p className="mt-3 mb-8 text-blue-100 text-base md:text-lg max-w-xl mx-auto">{t.ctaText}</p>
              {/* Book or text, never a call: the owner can't take calls on jobs. */}
              {BOOKING_ON ? (
                <Link href="/book" className={ctaButton}>
                  <CalendarCheck className="icon-jump w-5 h-5" />
                  {t.ctaBook}
                </Link>
              ) : (
                <a href="sms:+13466674364?body=Hi!%20I'd%20like%20a%20repair%20quote." className={ctaButton}>
                  <MessageSquare className="icon-jump w-5 h-5" />
                  {t.ctaText2}
                </a>
              )}
            </div>
          </div>
        </section>
      </main>
      <SiteFooter textUs={t.footerText} rights={t.rights} />
    </>);
}
