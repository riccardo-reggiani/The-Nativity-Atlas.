import type {
  AtlasFilterState,
  CountryChristmas,
  DateWindow,
  HolidayStatus,
  Region,
  TraditionTheme,
} from '../types/christmas';

export const REGIONS: Array<Region | 'All'> = [
  'All',
  'Europe',
  'Americas',
  'Asia',
  'Africa',
  'Oceania',
];

export const HOLIDAY_STATUSES: Array<HolidayStatus | 'All'> = [
  'All',
  'Public Holiday',
  'Observed / Minority',
  'Cultural / Secular',
  'Not Officially Celebrated',
];

export const DATE_WINDOWS: Array<DateWindow | 'All'> = [
  'All',
  'Dec 24–25',
  'Dec 6 – Jan 6 (Full Season)',
  'Jan 6–7 (Orthodox)',
  'Seasonal / Not Observed',
];

export const TRADITION_THEMES: Array<TraditionTheme | 'All'> = [
  'All',
  'Gift-Bearers',
  'Winter Folklore',
  'Midnight Vigils',
  'Culinary Feasts',
  'Lanterns & Light',
  'Carols & Processions',
  'Summer Solstice',
];

export function filterCountries(
  countries: CountryChristmas[],
  filters: AtlasFilterState
): CountryChristmas[] {
  const q = filters.searchQuery.trim().toLowerCase();

  return countries.filter((country) => {
    if (filters.region !== 'All' && country.region !== filters.region) {
      return false;
    }
    if (
      filters.holidayStatus !== 'All' &&
      country.holidayStatus !== filters.holidayStatus
    ) {
      return false;
    }
    if (
      filters.dateWindow !== 'All' &&
      country.dateWindow !== filters.dateWindow
    ) {
      return false;
    }
    if (
      filters.theme !== 'All' &&
      !country.themes.includes(filters.theme)
    ) {
      return false;
    }
    if (!q) {
      return true;
    }

    const searchableText = [
      country.name,
      country.capital,
      country.region,
      country.subregion,
      country.greeting,
      country.giftBearer,
      country.primaryDates,
      country.summary,
      ...country.signatureDishes,
      ...country.traditions.map((t) => `${t.title} ${t.category} ${t.description}`),
    ]
      .join(' ')
      .toLowerCase();

    return searchableText.includes(q);
  });
}

export function getRegionCounts(
  countries: CountryChristmas[]
): Record<Region, number> {
  const counts: Record<Region, number> = {
    Europe: 0,
    Americas: 0,
    Asia: 0,
    Africa: 0,
    Oceania: 0,
  };
  for (const c of countries) {
    counts[c.region] += 1;
  }
  return counts;
}

export function getStatusCounts(
  countries: CountryChristmas[]
): Record<HolidayStatus, number> {
  const counts: Record<HolidayStatus, number> = {
    'Public Holiday': 0,
    'Observed / Minority': 0,
    'Cultural / Secular': 0,
    'Not Officially Celebrated': 0,
  };
  for (const c of countries) {
    counts[c.holidayStatus] += 1;
  }
  return counts;
}

export function findCountryForGeometry(
  countries: CountryChristmas[],
  geoId?: string | number,
  geoName?: string
): CountryChristmas | undefined {
  if (geoId !== undefined && geoId !== null) {
    const padded = String(geoId).padStart(3, '0');
    const byIso = countries.find((c) => c.isoNumeric === padded);
    if (byIso) return byIso;
  }
  if (geoName) {
    const normalized = geoName.trim().toLowerCase();
    return countries.find(
      (c) =>
        c.name.toLowerCase() === normalized ||
        c.mapNames?.some((mn) => mn.toLowerCase() === normalized)
    );
  }
  return undefined;
}

export function getRelatedCountries(
  target: CountryChristmas,
  countries: CountryChristmas[],
  limit = 4
): CountryChristmas[] {
  return countries
    .filter((c) => c.id !== target.id)
    .map((candidate) => {
      let score = 0;
      if (candidate.subregion === target.subregion) score += 3;
      else if (candidate.region === target.region) score += 1;
      if (candidate.dateWindow === target.dateWindow) score += 2;
      for (const theme of candidate.themes) {
        if (target.themes.includes(theme)) score += 1;
      }
      return { candidate, score };
    })
    .sort((a, b) => b.score - a.score || a.candidate.name.localeCompare(b.candidate.name))
    .slice(0, limit)
    .map((item) => item.candidate);
}

export function getAccessionCode(country: CountryChristmas): string {
  const regionCode = country.region.slice(0, 3).toUpperCase();
  const suffix = country.isoNumeric ?? country.id;
  return `NAT-${regionCode}-${suffix}`;
}

export interface CalendarMilestone {
  id: string;
  dateLabel: string;
  title: string;
  description: string;
  countryIds: string[];
}

export const FESTIVE_CALENDAR_MILESTONES: CalendarMilestone[] = [
  {
    id: 'ber-months',
    dateLabel: 'Sep 1 – Dec 16',
    title: 'Early Advent, Ber Months & Dawn Simbang Gabi',
    description:
      'From the Philippines launching Christmas carols in September and Lebanon marking St. Barbara’s Eve (Dec 4) to St. Nicholas filling boots across Europe on Dec 5–6.',
    countryIds: ['PH', 'LB', 'NL', 'BE', 'DE', 'AT', 'CH', 'HU', 'LU'],
  },
  {
    id: 'light-midwinter',
    dateLabel: 'Dec 7 – Dec 16',
    title: 'Candles, Lucia Crowns & The Yule Lads',
    description:
      'Colombia lights millions of street candles on Dec 7, Guatemala burns the Devil, Iceland welcomes the first mountain Yule Lad on Dec 12, and Scandinavia crowns St. Lucia on Dec 13.',
    countryIds: ['CO', 'GT', 'NI', 'IS', 'SE', 'NO', 'HR', 'LC', 'VC'],
  },
  {
    id: 'nochebuena-vigil',
    dateLabel: 'December 24',
    title: 'Christmas Eve Vigils, Carp, & Midnight Réveillon',
    description:
      'Central Europe breaks the opłatek wafer over 12 meatless dishes, Latin America feasts on hallacas and tamales after Misa del Gallo, and Japan enjoys illuminations and strawberry cake.',
    countryIds: ['PL', 'LT', 'CZ', 'DK', 'FI', 'VE', 'PE', 'MX', 'JP', 'FR', 'IT'],
  },
  {
    id: 'nativity-day',
    dateLabel: 'December 25',
    title: 'Nativity Day & Southern Hemisphere Summer Feasts',
    description:
      'Australians, Kiwis, South Africans, and Pacific Islanders celebrate midsummer Christmas outdoors with barbecues, beach picnics, and earth ovens while Northern churches ring morning bells.',
    countryIds: ['AU', 'NZ', 'ZA', 'FJ', 'WS', 'NG', 'KE', 'GB', 'US', 'BR'],
  },
  {
    id: 'epiphany-orthodox',
    dateLabel: 'Jan 6 – Jan 7',
    title: 'Three Kings Parades, Armenian & Orthodox Nativity',
    description:
      'Spain and Latin America host Three Kings cavalcades and Italy greets La Befana on Jan 6, Armenia celebrates combined Nativity-Theophany, and Ethiopia, Egypt, Ukraine/Orthodox parishes, Serbia, and Georgia observe Jan 7.',
    countryIds: ['ES', 'PR', 'IT', 'AM', 'ET', 'EG', 'RS', 'GE', 'RU'],
  },
];
