export type Region = 'Europe' | 'Americas' | 'Asia' | 'Africa' | 'Oceania';

export type HolidayStatus =
  | 'Public Holiday'
  | 'Observed / Minority'
  | 'Cultural / Secular'
  | 'Not Officially Celebrated';

export type DateWindow =
  | 'Dec 24–25'
  | 'Dec 6 – Jan 6 (Full Season)'
  | 'Jan 6–7 (Orthodox)'
  | 'Jan 19 (Ethiopian / Eritrean)'
  | 'Seasonal / Not Observed';

export type TraditionTheme =
  | 'Gift-Bearers'
  | 'Winter Folklore'
  | 'Midnight Vigils'
  | 'Culinary Feasts'
  | 'Lanterns & Light'
  | 'Carols & Processions'
  | 'Summer Solstice';

export interface TraditionDetail {
  title: string;
  category: string;
  description: string;
}

export interface CountryChristmas {
  id: string;
  isoNumeric: string | null;
  mapNames?: string[];
  coordinates: [number, number]; // [longitude, latitude]
  name: string;
  region: Region;
  subregion: string;
  capital: string;
  holidayStatus: HolidayStatus;
  dateWindow: DateWindow;
  primaryDates: string;
  greeting: string;
  giftBearer: string;
  signatureDishes: string[];
  themes: TraditionTheme[];
  summary: string;
  traditions: TraditionDetail[];
}

export interface AtlasFilterState {
  searchQuery: string;
  region: Region | 'All';
  holidayStatus: HolidayStatus | 'All';
  dateWindow: DateWindow | 'All';
  theme: TraditionTheme | 'All';
}
