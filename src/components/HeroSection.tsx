import { useState } from 'react';
import { Globe2 } from 'lucide-react';
import type { CountryChristmas } from '../types/christmas';
import { getStatusCounts } from '../utils/atlasFilters';

interface HeroSectionProps {
  countries: CountryChristmas[];
}

export function HeroSection({ countries }: HeroSectionProps) {
  const [imgError, setImgError] = useState(false);
  const statusCounts = getStatusCounts(countries);

  return (
    <section id="top" className="border-b border-[#E2DBD0] bg-[#FBF9F5]">
      <div className="mx-auto max-w-7xl px-4 pt-10 pb-10 sm:px-6 lg:px-8 lg:pt-14 lg:pb-12">
        <div className="grid grid-cols-1 gap-10 lg:grid-cols-12 lg:items-stretch lg:gap-12">
          <div className="flex flex-col justify-between lg:col-span-6">
            <div>
              <p className="font-mono text-[11px] uppercase tracking-wider text-[#78716C] sm:text-xs sm:tracking-widest">
                Global Cultural Archive · {countries.length} Countries &amp; Territories
              </p>
              <h1
                className="mt-4 font-serif text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl lg:text-[3.5rem] lg:leading-[1.06]"
                style={{ textWrap: 'balance' }}
              >
                Every Christmas Tradition Around the World
              </h1>
              <p className="mt-5 max-w-xl text-base leading-relaxed text-[#44403C]">
                From Iceland’s thirteen mountain Yule Lads and Ethiopia’s white-robed dawn Genna
                vigils to Manila’s capiz-shell star lanterns and Tokyo’s strawberry-cake illuminations,
                explore the authentic customs, feasts, folklore, and seasonal realities of every nation on Earth.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <a
                href="#compendium"
                className="inline-flex items-center justify-center rounded-md bg-[#9A3412] px-5 py-2.5 text-sm font-medium text-[#FBF9F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#7C2D12] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
              >
                Browse All {countries.length} Countries
              </a>
              <a
                href="#world-map"
                className="inline-flex items-center justify-center rounded-md border border-[#D6CFC4] bg-[#F3EFE7] px-5 py-2.5 text-sm font-medium text-[#1C1917] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#9A3412]/50 hover:bg-[#EBE6DF] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412]"
              >
                Inspect World Map
              </a>
            </div>
          </div>

          <figure className="flex flex-col lg:col-span-6">
            <div className="relative flex-1 overflow-hidden rounded-lg border border-[#E2DBD0] bg-[#EBE6DF] min-h-[260px] lg:min-h-[360px]">
              {!imgError ? (
                <img
                  src="/src/assets/images/hero_nativity_atlas_1796141441142.jpg"
                  alt="Archival still life showing a brass globe, Scandinavian straw Yule goat, glowing capiz star lantern, evergreen pine branches, and an open world atlas"
                  referrerPolicy="no-referrer"
                  onError={() => setImgError(true)}
                  className="h-full w-full object-cover"
                />
              ) : (
                <div className="flex h-full min-h-[300px] flex-col items-center justify-center p-8 text-center text-[#57534E]">
                  <Globe2 className="h-12 w-12 text-[#9A3412]" aria-hidden="true" />
                  <p className="mt-3 font-serif text-xl text-[#1C1917]">
                    The Global Nativity Atlas
                  </p>
                </div>
              )}
            </div>
            <figcaption className="mt-2.5 font-serif text-xs italic text-[#57534E]">
              Fig. 1 — Curatorial still life: antique brass armillary sphere, Nordic straw Yule goat,
              Filipino capiz-shell parol lantern, and archival world atlas.
            </figcaption>
          </figure>
        </div>

        <dl className="mt-10 grid grid-cols-2 gap-4 border-t border-[#E2DBD0] pt-6 sm:grid-cols-4 lg:gap-8">
          <div>
            <dt className="text-xs font-medium text-[#57534E]">Nations &amp; Territories</dt>
            <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#1C1917]">
              {countries.length}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#57534E]">Public Holiday Status</dt>
            <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#14532D]">
              {statusCounts['Public Holiday']}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#57534E]">Minority &amp; Cultural</dt>
            <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#9A3412]">
              {statusCounts['Observed / Minority'] + statusCounts['Cultural / Secular']}
            </dd>
          </div>
          <div>
            <dt className="text-xs font-medium text-[#57534E]">Not Officially Observed</dt>
            <dd className="mt-1 font-mono text-2xl font-medium tabular-nums text-[#57534E]">
              {statusCounts['Not Officially Celebrated']}
            </dd>
          </div>
        </dl>
      </div>
    </section>
  );
}
