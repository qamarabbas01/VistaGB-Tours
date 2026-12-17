'use client';

import Button from '@/components/Button';
import { LazyFaqAccordion } from '@/components/lazy/FaqAccordion';
import { usePreferences } from '@/components/PreferencesProvider';
import type { faqs } from '@/data/hero';

type Faq = (typeof faqs)[number];

export function HomeFaq({ items }: { items: readonly Faq[] }) {
  const { t, locale } = usePreferences();
  const localizedItems =
    locale === 'ur'
      ? t.home.faq.items
      : items.map((item) => ({ question: item.question, answer: item.answer }));

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-3xl px-6 md:px-10">
        <p className="coord-label mb-3">{t.home.faq.eyebrow}</p>
        <h2 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
          {t.home.faq.title}
        </h2>
        <p className="mt-4 text-ice">
          {t.home.faq.intro}
        </p>
        <div className="mt-12">
          <LazyFaqAccordion items={localizedItems} />
        </div>
      </div>
    </section>
  );
}

export function HomeCta() {
  const { t } = usePreferences();

  return (
    <section className="relative overflow-hidden bg-slate py-20 md:py-28">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            'radial-gradient(ellipse at top, rgba(217,142,74,0.18), transparent 55%)',
        }}
      />
      <div className="relative mx-auto max-w-3xl px-6 text-center md:px-10">
        <p className="coord-label mb-4">{t.home.cta.eyebrow}</p>
        <h2 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
          {t.home.cta.title}
        </h2>
        <p className="mt-4 text-ice">
          {t.home.cta.intro}
        </p>
        <div className="mt-8 flex flex-col items-center justify-center gap-4 sm:flex-row">
          <Button
            href="/book"
            className="inline-block rounded-full bg-apricot px-8 py-3 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            {t.home.cta.request}
          </Button>
          <Button
            href="/destinations"
            className="inline-block rounded-full border border-ice/40 px-8 py-3 text-sm font-medium text-glacier transition-colors hover:border-apricot hover:text-apricot"
          >
            {t.home.cta.browse}
          </Button>
        </div>
      </div>
    </section>
  );
}
