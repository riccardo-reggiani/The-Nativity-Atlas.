import { useEffect, useState } from 'react';
import { Search, X } from 'lucide-react';
import type {
  AtlasFilterState,
  CountryChristmas,
  DateWindow,
  HolidayStatus,
  Region,
  TraditionTheme,
} from '../types/christmas';
import {
  DATE_WINDOWS,
  HOLIDAY_STATUSES,
  REGIONS,
  TRADITION_THEMES,
  getAccessionCode,
  getRegionCounts,
} from '../utils/atlasFilters';

interface CountryCompendiumProps {
  allCountries: CountryChristmas[];
  filteredCountries: CountryChristmas[];
  filters: AtlasFilterState;
  onChangeFilters: (next: AtlasFilterState) => void;
  onSelectCountry: (country: CountryChristmas) => void;
}

const INITIAL_PAGE_LIMIT = 24;

export function CountryCompendium({
  allCountries,
  filteredCountries,
  filters,
  onChangeFilters,
  onSelectCountry,
}: CountryCompendiumProps) {
  const [showAll, setShowAll] = useState(false);
  const regionCounts = getRegionCounts(allCountries);

  const hasActiveFilter =
    filters.searchQuery.trim() !== '' ||
    filters.region !== 'All' ||
    filters.holidayStatus !== 'All' ||
    filters.dateWindow !== 'All' ||
    filters.theme !== 'All';

  useEffect(() => {
    if (hasActiveFilter) {
      setShowAll(true);
    }
  }, [hasActiveFilter]);

  const visibleCountries = showAll
    ? filteredCountries
    : filteredCountries.slice(0, INITIAL_PAGE_LIMIT);

  const resetFilters = () => {
    onChangeFilters({
      searchQuery: '',
      region: 'All',
      holidayStatus: 'All',
      dateWindow: 'All',
      theme: 'All',
    });
    setShowAll(false);
  };

  return (
    <section id="compendium" className="border-b border-[#E2DBD0] bg-[#FBF9F5] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-4 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#78716C]">
              Complete Compendium · Alphabetical Index
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Every Country &amp; Territory
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
              Search across {allCountries.length} nations by country name, traditional dish,
              folklore figure, greeting, or festival date.
            </p>
          </div>

          <p
            data-testid="compendium-count"
            className="font-mono text-xs tabular-nums text-[#57534E]"
          >
            Showing {visibleCountries.length} of {filteredCountries.length} matching (
            {allCountries.length} total)
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="mt-8 space-y-4 border-y border-[#E2DBD0] bg-[#F3EFE7]/60 p-4 sm:p-5">
          <div className="flex flex-col gap-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="relative flex-1">
              <label htmlFor="country-search" className="sr-only">
                Search countries, traditions, dishes, or folklore figures
              </label>
              <Search
                className="pointer-events-none absolute top-1/2 left-3.5 h-4 w-4 -translate-y-1/2 text-[#78716C]"
                aria-hidden="true"
              />
              <input
                id="country-search"
                type="text"
                role="searchbox"
                value={filters.searchQuery}
                onChange={(e) =>
                  onChangeFilters({ ...filters, searchQuery: e.target.value })
                }
                placeholder="Search country, tradition, dish, or figure (e.g., Yule Lads, Panettone, Ethiopia, Parol)..."
                className="w-full rounded-md border border-[#D6CFC4] bg-[#FBF9F5] py-2.5 pr-10 pl-10 text-sm text-[#1C1917] placeholder:text-[#78716C] focus:border-[#9A3412] focus:outline-none"
              />
              {filters.searchQuery && (
                <button
                  type="button"
                  onClick={() => onChangeFilters({ ...filters, searchQuery: '' })}
                  aria-label="Clear search query"
                  className="absolute top-1/2 right-2.5 -translate-y-1/2 rounded p-1 text-[#57534E] hover:text-[#1C1917] cursor-pointer"
                >
                  <X className="h-4 w-4" aria-hidden="true" />
                </button>
              )}
            </div>

            <div
              role="group"
              aria-label="Filter by continent"
              className="flex flex-wrap items-center gap-1 rounded-md border border-[#E2DBD0] bg-[#EBE6DF] p-1"
            >
              {REGIONS.map((region) => {
                const count =
                  region === 'All' ? allCountries.length : regionCounts[region as Region];
                const active = filters.region === region;
                return (
                  <button
                    key={region}
                    type="button"
                    onClick={() => onChangeFilters({ ...filters, region })}
                    className={`rounded px-2.5 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                      active
                        ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                        : 'text-[#57534E] hover:text-[#1C1917]'
                    }`}
                  >
                    {region} <span className="font-mono tabular-nums">({count})</span>
                  </button>
                );
              })}
            </div>
          </div>

          <div className="grid grid-cols-1 gap-3 sm:grid-cols-3 lg:grid-cols-4">
            <div>
              <label
                htmlFor="filter-status"
                className="block text-xs font-medium text-[#57534E]"
              >
                Holiday Status
              </label>
              <select
                id="filter-status"
                value={filters.holidayStatus}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    holidayStatus: e.target.value as HolidayStatus | 'All',
                  })
                }
                className="mt-1 w-full rounded-md border border-[#D6CFC4] bg-[#FBF9F5] px-3 py-2 text-xs text-[#1C1917] focus:border-[#9A3412] focus:outline-none"
              >
                {HOLIDAY_STATUSES.map((status) => (
                  <option key={status} value={status}>
                    {status === 'All' ? 'All Holiday Statuses' : status}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-dates"
                className="block text-xs font-medium text-[#57534E]"
              >
                Calendar Window
              </label>
              <select
                id="filter-dates"
                value={filters.dateWindow}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    dateWindow: e.target.value as DateWindow | 'All',
                  })
                }
                className="mt-1 w-full rounded-md border border-[#D6CFC4] bg-[#FBF9F5] px-3 py-2 text-xs text-[#1C1917] focus:border-[#9A3412] focus:outline-none"
              >
                {DATE_WINDOWS.map((win) => (
                  <option key={win} value={win}>
                    {win === 'All' ? 'All Calendar Dates' : win}
                  </option>
                ))}
              </select>
            </div>

            <div>
              <label
                htmlFor="filter-theme"
                className="block text-xs font-medium text-[#57534E]"
              >
                Tradition Theme
              </label>
              <select
                id="filter-theme"
                value={filters.theme}
                onChange={(e) =>
                  onChangeFilters({
                    ...filters,
                    theme: e.target.value as TraditionTheme | 'All',
                  })
                }
                className="mt-1 w-full rounded-md border border-[#D6CFC4] bg-[#FBF9F5] px-3 py-2 text-xs text-[#1C1917] focus:border-[#9A3412] focus:outline-none"
              >
                {TRADITION_THEMES.map((theme) => (
                  <option key={theme} value={theme}>
                    {theme === 'All' ? 'All Tradition Themes' : theme}
                  </option>
                ))}
              </select>
            </div>

            <div className="flex items-end">
              <button
                type="button"
                onClick={resetFilters}
                disabled={!hasActiveFilter}
                className="w-full rounded-md border border-[#D6CFC4] bg-[#FBF9F5] px-4 py-2 text-xs font-medium text-[#1C1917] whitespace-nowrap transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] disabled:cursor-not-allowed disabled:opacity-45 cursor-pointer"
              >
                Reset Filters
              </button>
            </div>
          </div>
        </div>

        {/* Results Grid or Empty State */}
        {filteredCountries.length === 0 ? (
          <div className="mt-10 rounded-lg border border-[#E2DBD0] bg-[#F3EFE7]/50 px-6 py-14 text-center">
            <h3 className="font-serif text-2xl font-semibold text-[#1C1917]">
              No matching countries found
            </h3>
            <p className="mx-auto mt-2 max-w-md text-sm text-[#57534E]">
              Try searching for a broader dish, region, or folk figure, or reset the active
              filters to explore all {allCountries.length} nations.
            </p>
            <button
              type="button"
              onClick={resetFilters}
              className="mt-5 rounded-md bg-[#9A3412] px-4 py-2 text-xs font-medium text-[#FBF9F5] hover:bg-[#7C2D12] cursor-pointer"
            >
              Reset All Filters
            </button>
          </div>
        ) : (
          <>
            <div
              data-testid="country-grid"
              className="mt-8 grid grid-cols-1 gap-5 md:grid-cols-2 lg:grid-cols-3"
            >
              {visibleCountries.map((country) => (
                <button
                  key={country.id}
                  type="button"
                  onClick={() => onSelectCountry(country)}
                  className="group flex h-full flex-col justify-between rounded-md border border-[#E2DBD0] bg-white p-5 text-left transition-colors duration-150 hover:border-[#9A3412]/60 focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] cursor-pointer"
                >
                  <div>
                    <p className="font-mono text-[11px] text-[#78716C]">
                      <span>{getAccessionCode(country)}</span>
                      <span aria-hidden="true"> · </span>
                      <span>{country.region}</span>
                      <span aria-hidden="true"> · </span>
                      <span
                        className={
                          country.holidayStatus === 'Public Holiday'
                            ? 'text-[#14532D] font-medium'
                            : country.holidayStatus === 'Not Officially Celebrated'
                              ? 'text-[#78716C]'
                              : 'text-[#9A3412]'
                        }
                      >
                        {country.holidayStatus}
                      </span>
                    </p>

                    <h3 className="mt-2 font-serif text-2xl font-semibold text-[#1C1917] group-hover:text-[#9A3412] transition-colors duration-150">
                      {country.name}
                    </h3>
                    <p className="mt-0.5 text-xs italic text-[#57534E]">{country.greeting}</p>
                    <p className="mt-3 line-clamp-2 text-sm leading-relaxed text-[#44403C]">
                      {country.summary}
                    </p>
                  </div>

                  <div className="mt-4 flex items-center justify-between gap-2 border-t border-[#F0EAE0] pt-3 text-xs text-[#57534E]">
                    <span className="truncate">{country.primaryDates}</span>
                    <span className="font-mono text-[11px] tabular-nums shrink-0 text-[#9A3412]">
                      {country.traditions.length}{' '}
                      {country.traditions.length === 1 ? 'entry' : 'entries'} →
                    </span>
                  </div>
                </button>
              ))}
            </div>

            {filteredCountries.length > INITIAL_PAGE_LIMIT && (
              <div className="mt-10 flex justify-center">
                <button
                  type="button"
                  onClick={() => setShowAll((prev) => !prev)}
                  className="rounded-md border border-[#D6CFC4] bg-[#F3EFE7] px-6 py-2.5 text-sm font-medium text-[#1C1917] whitespace-nowrap transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] cursor-pointer"
                >
                  {showAll
                    ? `Collapse to First ${INITIAL_PAGE_LIMIT} Countries`
                    : `Show All ${filteredCountries.length} Countries (${
                        filteredCountries.length - INITIAL_PAGE_LIMIT
                      } more)`}
                </button>
              </div>
            )}
          </>
        )}
      </div>
    </section>
  );
}
