'use client';

import OptimizedImage from '@/components/OptimizedImage';
import Link from 'next/link';
import { LocationMeta } from '@/components/destination-card/LocationMeta';
import { usePreferences } from '@/components/PreferencesProvider';
import type { RegionDestination } from '@/data/types';

export function HomePopularDestinations({
  destinations,
}: {
  destinations: readonly RegionDestination[];
}) {
  const { t } = usePreferences();

  return (
    <section className="py-20 md:py-28">
      <div className="mx-auto max-w-7xl px-6 md:px-10">
        <div className="flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="coord-label mb-3">{t.home.popular.eyebrow}</p>
            <h2 className="font-display text-3xl font-semibold leading-tight md:text-5xl">
              {t.home.popular.title}
            </h2>
            <p className="mt-4 max-w-xl text-ice">
              {t.home.popular.intro}
            </p>
          </div>
          <Link
            href="/destinations"
            className="hidden text-sm font-medium text-apricot hover:underline md:inline"
          >
            {t.home.popular.viewAll} →
          </Link>
        </div>

        <div className="scroll-row mt-12 flex gap-6 overflow-x-auto pb-4">
          {destinations.map((dest) => (
            <Link
              href={`/destinations/${dest.slug}`}
              key={dest.slug}
              className="group flex w-[300px] flex-shrink-0 flex-col overflow-hidden rounded-2xl border border-teal/20 bg-slate transition-colors hover:border-apricot/50 md:w-[340px]"
            >
              <div className="relative h-52 w-full overflow-hidden">
                <OptimizedImage
                  src={dest.image}
                  alt={dest.name}
                  fill
                  sizes="(max-width: 768px) 300px, 340px"
                  className="object-cover transition-transform duration-700 group-hover:scale-110"
                />
              </div>
              <div className="flex flex-1 flex-col p-6">
                <h3 className="font-display text-2xl font-semibold text-glacier transition-colors group-hover:text-apricot">
                  {dest.name}
                </h3>
                <LocationMeta
                  altitude={dest.altitude}
                  region={dest.region}
                  bestTime={dest.bestTime}
                />
                <span className="mt-auto inline-block pt-5 text-sm font-medium text-apricot">
                  {t.home.popular.explore} →
                </span>
              </div>
            </Link>
          ))}
        </div>
        <div className="mt-8 flex justify-center md:hidden">
          <Link
            href="/destinations"
            className="rounded-full bg-apricot px-6 py-2 text-sm font-semibold text-ink transition-transform hover:scale-[1.03]"
          >
            {t.home.popular.viewAll}
          </Link>
        </div>
      </div>
    </section>
  );
}
