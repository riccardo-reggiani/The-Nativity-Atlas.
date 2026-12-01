import { useEffect, useRef } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import type { CountryChristmas } from '../types/christmas';
import { getAccessionCode, getRelatedCountries } from '../utils/atlasFilters';

interface CountryMonographModalProps {
  country: CountryChristmas | null;
  allCountries: CountryChristmas[];
  onClose: () => void;
  onSelectCountry: (country: CountryChristmas) => void;
}

export function CountryMonographModal({
  country,
  allCountries,
  onClose,
  onSelectCountry,
}: CountryMonographModalProps) {
  const scrollRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  useEffect(() => {
    if (!country) return;
    scrollRef.current?.scrollTo({ top: 0 });
    closeBtnRef.current?.focus();

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        onClose();
      }
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [country, onClose]);

  if (!country) return null;

  const currentIndex = allCountries.findIndex((c) => c.id === country.id);
  const prevCountry =
    allCountries[(currentIndex - 1 + allCountries.length) % allCountries.length];
  const nextCountry = allCountries[(currentIndex + 1) % allCountries.length];
  const related = getRelatedCountries(country, allCountries, 4);

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="monograph-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#1C1917]/55 p-3 sm:p-6"
      onClick={(e) => {
        if (e.target === e.currentTarget) onClose();
      }}
    >
      <div
        ref={scrollRef}
        className="relative max-h-[92vh] w-full max-w-4xl overflow-y-auto rounded-lg border border-[#D6CFC4] bg-[#FBF9F5] shadow-2xl"
      >
        {/* Sticky Top Monograph Header */}
        <div className="sticky top-0 z-10 flex items-center justify-between gap-4 border-b border-[#E2DBD0] bg-[#FBF9F5]/95 px-6 py-4 backdrop-blur-sm">
          <div className="min-w-0">
            <p className="truncate font-mono text-xs text-[#78716C]">
              {getAccessionCode(country)} · {country.subregion} · Capital: {country.capital}
            </p>
          </div>
          <button
            ref={closeBtnRef}
            type="button"
            onClick={onClose}
            aria-label={`Close monograph for ${country.name}`}
            className="inline-flex h-9 w-9 shrink-0 items-center justify-center rounded-md border border-[#D6CFC4] bg-[#F3EFE7] text-[#1C1917] transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        <div className="px-6 py-8 sm:px-10">
          {/* Title Block */}
          <header className="border-b border-[#E2DBD0] pb-6">
            <p className="text-xs font-medium text-[#57534E]">
              <span>{country.region}</span>
              <span aria-hidden="true"> / </span>
              <span
                className={
                  country.holidayStatus === 'Public Holiday'
                    ? 'text-[#14532D] font-semibold'
                    : 'text-[#9A3412] font-semibold'
                }
              >
                {country.holidayStatus}
              </span>
            </p>
            <h2
              id="monograph-title"
              className="mt-2 font-serif text-4xl font-semibold tracking-tight text-[#1C1917] sm:text-5xl"
            >
              {country.name}
            </h2>
            <p className="mt-2 font-serif text-xl italic text-[#57534E]">
              “{country.greeting}”
            </p>
          </header>

          {/* Museum Accession Metadata Grid */}
          <dl className="grid grid-cols-1 gap-x-8 gap-y-4 border-b border-[#E2DBD0] py-6 sm:grid-cols-2">
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                Primary Celebration Dates
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1C1917]">
                {country.primaryDates}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                Gift-Bearer / Folk Figure
              </dt>
              <dd className="mt-1 text-sm font-medium text-[#1C1917]">
                {country.giftBearer}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                Signature Dishes &amp; Drinks
              </dt>
              <dd className="mt-1 text-sm text-[#44403C]">
                {country.signatureDishes.join(' · ')}
              </dd>
            </div>
            <div>
              <dt className="font-mono text-[11px] uppercase tracking-wider text-[#78716C]">
                Documented Themes
              </dt>
              <dd className="mt-1 text-sm text-[#44403C]">
                {country.themes.join(' · ')}
              </dd>
            </div>
          </dl>

          {/* Editorial Overview */}
          <div className="border-b border-[#E2DBD0] py-6">
            <p className="max-w-prose text-base leading-relaxed text-[#292524] first-letter:float-left first-letter:mr-3 first-letter:mt-1 first-letter:font-serif first-letter:text-5xl first-letter:font-semibold first-letter:leading-none first-letter:text-[#9A3412]">
              {country.summary}
            </p>
          </div>

          {/* Documented Traditions */}
          <div className="py-7">
            <h3 className="font-mono text-xs uppercase tracking-widest text-[#78716C]">
              Documented Customs &amp; Folklore ({country.traditions.length})
            </h3>

            <ol className="mt-5 space-y-6">
              {country.traditions.map((item, idx) => (
                <li
                  key={item.title}
                  className="border-b border-[#F0EAE0] pb-5 last:border-b-0 last:pb-0"
                >
                  <p className="font-mono text-xs text-[#9A3412]">
                    {String(idx + 1).padStart(2, '0')}. {item.category}
                  </p>
                  <h4 className="mt-1 font-serif text-2xl font-semibold text-[#1C1917]">
                    {item.title}
                  </h4>
                  <p className="mt-2 max-w-prose text-sm leading-relaxed text-[#44403C]">
                    {item.description}
                  </p>
                </li>
              ))}
            </ol>
          </div>

          {/* Related Countries & Alphabetical Navigation */}
          <div className="border-t border-[#E2DBD0] pt-6">
            <p className="font-mono text-xs uppercase tracking-widest text-[#78716C]">
              Related Cultural Traditions
            </p>
            <div className="mt-3 grid grid-cols-1 gap-3 sm:grid-cols-2">
              {related.map((rel) => (
                <button
                  key={rel.id}
                  type="button"
                  onClick={() => onSelectCountry(rel)}
                  className="flex items-center justify-between rounded border border-[#E2DBD0] bg-[#F3EFE7]/60 px-4 py-2.5 text-left transition-colors duration-150 hover:border-[#9A3412] cursor-pointer"
                >
                  <div>
                    <p className="font-serif text-lg font-semibold text-[#1C1917]">
                      {rel.name}
                    </p>
                    <p className="text-xs text-[#57534E]">{rel.primaryDates}</p>
                  </div>
                  <span className="font-mono text-xs text-[#9A3412]">Read →</span>
                </button>
              ))}
            </div>

            <div className="mt-6 flex items-center justify-between gap-4 border-t border-[#E2DBD0] pt-5">
              <button
                type="button"
                onClick={() => onSelectCountry(prevCountry)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
                <span>Previous: {prevCountry.name}</span>
              </button>
              <button
                type="button"
                onClick={() => onSelectCountry(nextCountry)}
                className="inline-flex items-center gap-1.5 text-xs font-medium text-[#57534E] hover:text-[#1C1917] cursor-pointer"
              >
                <span>Next: {nextCountry.name}</span>
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
