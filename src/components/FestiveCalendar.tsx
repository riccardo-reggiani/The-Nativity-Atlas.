import type { CountryChristmas } from '../types/christmas';
import { FESTIVE_CALENDAR_MILESTONES } from '../utils/atlasFilters';

interface FestiveCalendarProps {
  countries: CountryChristmas[];
  onSelectCountry: (country: CountryChristmas) => void;
}

export function FestiveCalendar({ countries, onSelectCountry }: FestiveCalendarProps) {
  const countryById = new Map(countries.map((c) => [c.id, c]));

  return (
    <section id="calendar" className="border-b border-[#E2DBD0] bg-[#F3EFE7]/65 py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78716C]">
            Chronological Survey · September through January
          </p>
          <h2
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            The Global Festive Calendar
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
            Christmas does not unfold on a single day worldwide. Depending on Gregorian, Julian,
            Coptic, Ge’ez, and local folk calendars, celebrations span from September’s carols in the
            Philippines to Orthodox Nativity in mid-January.
          </p>
        </div>

        <ol className="mt-10 divide-y divide-[#E2DBD0] border-y border-[#E2DBD0] bg-[#FBF9F5]">
          {FESTIVE_CALENDAR_MILESTONES.map((milestone, index) => (
            <li
              key={milestone.id}
              className="grid grid-cols-1 gap-6 px-6 py-7 lg:grid-cols-12 lg:items-start lg:gap-8"
            >
              <div className="lg:col-span-3">
                <p className="font-mono text-xs tabular-nums text-[#9A3412]">
                  {String(index + 1).padStart(2, '0')}. {milestone.dateLabel}
                </p>
                <h3 className="mt-1 font-serif text-xl font-semibold text-[#1C1917]">
                  {milestone.title}
                </h3>
              </div>

              <p className="text-sm leading-relaxed text-[#44403C] lg:col-span-5">
                {milestone.description}
              </p>

              <div className="flex flex-wrap gap-2 lg:col-span-4">
                {milestone.countryIds.map((cid) => {
                  const country = countryById.get(cid);
                  if (!country) return null;
                  return (
                    <button
                      key={cid}
                      type="button"
                      onClick={() => onSelectCountry(country)}
                      className="rounded border border-[#D6CFC4] bg-[#FBF9F5] px-2.5 py-1 text-xs font-medium text-[#1C1917] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] cursor-pointer"
                    >
                      {country.name}
                    </button>
                  );
                })}
              </div>
            </li>
          ))}
        </ol>
      </div>
    </section>
  );
}
