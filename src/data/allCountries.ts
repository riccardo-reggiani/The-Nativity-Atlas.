import { COUNTRIES_AFRICA_A_TO_M } from './countriesAfricaAtoM';
import { COUNTRIES_AFRICA_N_TO_Z } from './countriesAfricaNtoZ';
import { COUNTRIES_AMERICAS } from './countriesAmericas';
import { COUNTRIES_ASIA } from './countriesAsia';
import { COUNTRIES_EUROPE } from './countriesEurope';
import { COUNTRIES_OCEANIA } from './countriesOceania';
import type { CountryChristmas } from '../types/christmas';

export const ALL_COUNTRIES: CountryChristmas[] = [
  ...COUNTRIES_EUROPE,
  ...COUNTRIES_AMERICAS,
  ...COUNTRIES_ASIA,
  ...COUNTRIES_AFRICA_A_TO_M,
  ...COUNTRIES_AFRICA_N_TO_Z,
  ...COUNTRIES_OCEANIA,
].sort((a, b) => a.name.localeCompare(b.name));
