import { useMemo, useState } from 'react';
import { CountryCompendium } from './components/CountryCompendium';
import { CountryMonographModal } from './components/CountryMonographModal';
import { FestiveCalendar } from './components/FestiveCalendar';
import { HeroSection } from './components/HeroSection';
import { TopBar } from './components/TopBar';
import { TraditionGalleries } from './components/TraditionGalleries';
import { WorldAtlasMap } from './components/WorldAtlasMap';
import { ALL_COUNTRIES } from './data/allCountries';
import type { AtlasFilterState, CountryChristmas, TraditionTheme } from './types/christmas';
import { filterCountries } from './utils/atlasFilters';

export default function App() {
  const [filters, setFilters] = useState<AtlasFilterState>({
    searchQuery: '',
    region: 'All',
    holidayStatus: 'All',
    dateWindow: 'All',
    theme: 'All',
  });

  const [selectedCountry, setSelectedCountry] = useState<CountryChristmas | null>(null);

  const filteredCountries = useMemo(
    () => filterCountries(ALL_COUNTRIES, filters),
    [filters]
  );

  const handleSurpriseCountry = () => {
    const pool = filteredCountries.length > 0 ? filteredCountries : ALL_COUNTRIES;
    const candidates =
      selectedCountry && pool.length > 1
        ? pool.filter((c) => c.id !== selectedCountry.id)
        : pool;
    const pick = candidates[Math.floor(Math.random() * candidates.length)];
    if (pick) setSelectedCountry(pick);
  };

  const handleSelectTheme = (theme: TraditionTheme) => {
    setFilters((prev) => ({ ...prev, theme }));
    document.getElementById('compendium')?.scrollIntoView({ behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen bg-[#FBF9F5] text-[#1C1917]">
      <TopBar onSurpriseCountry={handleSurpriseCountry} />

      <main>
        <HeroSection countries={ALL_COUNTRIES} />

        <WorldAtlasMap
          countries={ALL_COUNTRIES}
          selectedCountryId={selectedCountry?.id ?? null}
          onSelectCountry={setSelectedCountry}
        />

        <CountryCompendium
          allCountries={ALL_COUNTRIES}
          filteredCountries={filteredCountries}
          filters={filters}
          onChangeFilters={setFilters}
          onSelectCountry={setSelectedCountry}
        />

        <FestiveCalendar
          countries={ALL_COUNTRIES}
          onSelectCountry={setSelectedCountry}
        />

        <TraditionGalleries onSelectTheme={handleSelectTheme} />
      </main>

      <footer className="border-t border-[#E2DBD0] bg-[#F3EFE7]/70 py-10">
        <div className="mx-auto flex max-w-7xl flex-col gap-4 px-4 text-xs text-[#57534E] sm:flex-row sm:items-center sm:justify-between sm:px-6 lg:px-8">
          <p>
            <strong className="font-serif text-sm font-semibold text-[#1C1917]">
              The Nativity Atlas
            </strong>{' '}
            · Cultural Encyclopedia of Global Christmas &amp; Midwinter Traditions
          </p>
          <p className="font-mono tabular-nums">
            {ALL_COUNTRIES.length} Sovereign Nations &amp; Territories Documented
          </p>
        </div>
      </footer>

      <CountryMonographModal
        country={selectedCountry}
        allCountries={ALL_COUNTRIES}
        onClose={() => setSelectedCountry(null)}
        onSelectCountry={setSelectedCountry}
      />
    </div>
  );
}
