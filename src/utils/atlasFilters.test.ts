import test from 'node:test';
import assert from 'node:assert/strict';
import { readFileSync } from 'node:fs';
import { resolve } from 'node:path';
import { ALL_COUNTRIES } from '../data/allCountries';
import {
  filterCountries,
  findCountryForGeometry,
  getAccessionCode,
  getRegionCounts,
  getRelatedCountries,
  getStatusCounts,
  FESTIVE_CALENDAR_MILESTONES,
} from './atlasFilters';

test('dataset includes at least 195 sovereign countries and territories with unique IDs', () => {
  assert.ok(ALL_COUNTRIES.length >= 195, `Expected >= 195 countries, got ${ALL_COUNTRIES.length}`);

  const ids = new Set<string>();
  const names = new Set<string>();
  const isoNumerics = new Set<string>();

  for (const country of ALL_COUNTRIES) {
    assert.ok(country.id.length >= 2, `Invalid id on ${country.name}`);
    assert.ok(!ids.has(country.id), `Duplicate id: ${country.id}`);
    ids.add(country.id);

    assert.ok(!names.has(country.name), `Duplicate name: ${country.name}`);
    names.add(country.name);

    if (country.isoNumeric !== null) {
      assert.match(country.isoNumeric, /^\d{3}$/, `Invalid isoNumeric on ${country.name}`);
      assert.ok(!isoNumerics.has(country.isoNumeric), `Duplicate isoNumeric: ${country.isoNumeric}`);
      isoNumerics.add(country.isoNumeric);
    }

    assert.ok(country.traditions.length >= 1, `Missing traditions for ${country.name}`);
    assert.ok(country.summary.length > 20, `Summary too short for ${country.name}`);
  }
});

test('every sovereign geometry in world-atlas resolves to a dataset entry', () => {
  const raw = readFileSync(resolve('node_modules/world-atlas/countries-110m.json'), 'utf8');
  const atlas = JSON.parse(raw) as {
    objects: { countries: { geometries: Array<{ id?: string; properties?: { name?: string } }> } };
  };

  const ignoredTerritories = new Set(['Antarctica', 'Fr. S. Antarctic Lands', 'Falkland Is.', 'N. Cyprus', 'Somaliland']);
  const missing: string[] = [];

  for (const geom of atlas.objects.countries.geometries) {
    const gName = geom.properties?.name ?? '';
    if (ignoredTerritories.has(gName)) continue;
    const match = findCountryForGeometry(ALL_COUNTRIES, geom.id, gName);
    if (!match) {
      missing.push(`${geom.id}:${gName}`);
    }
  }

  assert.deepEqual(missing, [], `Unmapped world-atlas geometries: ${missing.join(', ')}`);
});

test('filterCountries filters by search query, region, holiday status, and theme', () => {
  const icelandOnly = filterCountries(ALL_COUNTRIES, {
    searchQuery: 'Yule Lads',
    region: 'All',
    holidayStatus: 'All',
    dateWindow: 'All',
    theme: 'All',
  });
  assert.equal(icelandOnly.length, 1);
  assert.equal(icelandOnly[0].id, 'IS');

  const orthodoxAfrica = filterCountries(ALL_COUNTRIES, {
    searchQuery: '',
    region: 'Africa',
    holidayStatus: 'Public Holiday',
    dateWindow: 'Jan 6–7 (Orthodox)',
    theme: 'All',
  });
  assert.ok(orthodoxAfrica.some((c) => c.id === 'ET'));
  assert.ok(orthodoxAfrica.some((c) => c.id === 'EG'));
  assert.ok(orthodoxAfrica.some((c) => c.id === 'ER'));

  const noMatch = filterCountries(ALL_COUNTRIES, {
    searchQuery: 'zzzz-nonexistent-tradition-xyz',
    region: 'All',
    holidayStatus: 'All',
    dateWindow: 'All',
    theme: 'All',
  });
  assert.equal(noMatch.length, 0);
});

test('region and status counts sum to total countries', () => {
  const regions = getRegionCounts(ALL_COUNTRIES);
  const regionSum = Object.values(regions).reduce((acc, n) => acc + n, 0);
  assert.equal(regionSum, ALL_COUNTRIES.length);

  const statuses = getStatusCounts(ALL_COUNTRIES);
  const statusSum = Object.values(statuses).reduce((acc, n) => acc + n, 0);
  assert.equal(statusSum, ALL_COUNTRIES.length);
});

test('calendar milestones reference valid country IDs and related countries exclude target', () => {
  const idSet = new Set(ALL_COUNTRIES.map((c) => c.id));
  for (const milestone of FESTIVE_CALENDAR_MILESTONES) {
    for (const cid of milestone.countryIds) {
      assert.ok(idSet.has(cid), `Milestone ${milestone.id} references unknown id ${cid}`);
    }
  }

  const italy = ALL_COUNTRIES.find((c) => c.id === 'IT')!;
  const related = getRelatedCountries(italy, ALL_COUNTRIES, 4);
  assert.equal(related.length, 4);
  assert.ok(!related.some((r) => r.id === 'IT'));
  assert.equal(getAccessionCode(italy), 'NAT-EUR-380');
});
