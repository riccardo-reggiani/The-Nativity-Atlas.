import { useMemo, useState } from 'react';
import { geoGraticule10, geoNaturalEarth1, geoPath } from 'd3-geo';
import { feature } from 'topojson-client';
import type { Feature, FeatureCollection, Geometry } from 'geojson';
import worldAtlas from 'world-atlas/countries-110m.json';
import type { CountryChristmas, HolidayStatus, Region } from '../types/christmas';
import { findCountryForGeometry, getAccessionCode } from '../utils/atlasFilters';

interface WorldAtlasMapProps {
  countries: CountryChristmas[];
  selectedCountryId: string | null;
  onSelectCountry: (country: CountryChristmas) => void;
}

type MapZoomRegion = 'All' | Region;

const REGION_BOUNDS: Record<MapZoomRegion, { center: [number, number]; scale: number; translate: [number, number] }> = {
  All: { center: [10, 12], scale: 196, translate: [495, 268] },
  Europe: { center: [14, 52], scale: 690, translate: [500, 260] },
  Americas: { center: [-78, 12], scale: 265, translate: [500, 260] },
  Asia: { center: [88, 30], scale: 360, translate: [500, 260] },
  Africa: { center: [18, 2], scale: 410, translate: [500, 260] },
  Oceania: { center: [158, -18], scale: 440, translate: [500, 260] },
};

function getFillColor(status: HolidayStatus, isActive: boolean): string {
  if (isActive) return '#7C2D12';
  switch (status) {
    case 'Public Holiday':
      return '#14532D';
    case 'Observed / Minority':
      return '#B45309';
    case 'Cultural / Secular':
      return '#9A3412';
    case 'Not Officially Celebrated':
      return '#D6CFC4';
  }
}

export function WorldAtlasMap({
  countries,
  selectedCountryId,
  onSelectCountry,
}: WorldAtlasMapProps) {
  const [zoomRegion, setZoomRegion] = useState<MapZoomRegion>('All');
  const [hoveredCountry, setHoveredCountry] = useState<CountryChristmas | null>(null);

  const worldFeatures = useMemo(() => {
    const topo = worldAtlas as unknown as {
      type: 'Topology';
      objects: { countries: { type: 'GeometryCollection'; geometries: Array<unknown> } };
    };
    const collection = feature(
      topo as unknown as Parameters<typeof feature>[0],
      topo.objects.countries as unknown as Parameters<typeof feature>[1]
    ) as unknown as FeatureCollection<Geometry, { name?: string }>;
    return collection.features.filter(
      (f) => f.properties?.name !== 'Antarctica' && f.properties?.name !== 'Fr. S. Antarctic Lands'
    );
  }, []);

  const { pathGenerator, projection, graticulePath } = useMemo(() => {
    const { center, scale, translate } = REGION_BOUNDS[zoomRegion];
    const proj = geoNaturalEarth1().center(center).scale(scale).translate(translate);
    const pathGen = geoPath(proj);
    const grat = pathGen(geoGraticule10()) ?? '';
    return { pathGenerator: pathGen, projection: proj, graticulePath: grat };
  }, [zoomRegion]);

  const microstates = useMemo(
    () =>
      countries.filter(
        (c) =>
          c.isoNumeric === null &&
          !c.mapNames?.length &&
          (zoomRegion === 'All' || c.region === zoomRegion)
      ),
    [countries, zoomRegion]
  );

  const inspectedCountry =
    hoveredCountry ??
    countries.find((c) => c.id === selectedCountryId) ??
    countries.find((c) => c.id === 'IT') ??
    countries[0];

  return (
    <section id="world-map" className="border-b border-[#E2DBD0] bg-[#F3EFE7]/55 py-14">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col gap-6 lg:flex-row lg:items-end lg:justify-between">
          <div className="max-w-2xl">
            <p className="font-mono text-xs uppercase tracking-widest text-[#78716C]">
              Interactive Cartography · Natural Earth Projection
            </p>
            <h2
              className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
              style={{ textWrap: 'balance' }}
            >
              Atlas of Global Celebrations
            </h2>
            <p className="mt-2 text-sm leading-relaxed text-[#44403C]">
              Select any country polygon or island marker to open its full archival monograph of
              Christmas customs, gift-givers, and festive dishes.
            </p>
          </div>

          <div
            role="group"
            aria-label="Map region focus"
            className="flex flex-wrap items-center gap-1 rounded-lg border border-[#E2DBD0] bg-[#EBE6DF] p-1"
          >
            {(['All', 'Europe', 'Americas', 'Asia', 'Africa', 'Oceania'] as MapZoomRegion[]).map(
              (region) => (
                <button
                  key={region}
                  type="button"
                  onClick={() => setZoomRegion(region)}
                  className={`rounded-md px-3 py-1.5 text-xs font-medium whitespace-nowrap shrink-0 transition-colors duration-150 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#9A3412] ${
                    zoomRegion === region
                      ? 'bg-[#FBF9F5] text-[#1C1917] shadow-xs'
                      : 'text-[#57534E] hover:text-[#1C1917]'
                  }`}
                >
                  {region === 'All' ? 'Whole World' : region}
                </button>
              )
            )}
          </div>
        </div>

        <div className="mt-8 overflow-hidden rounded-lg border border-[#E2DBD0] bg-[#FBF9F5]">
          <div className="relative w-full bg-[#F5F1EA]">
            <svg
              viewBox="0 0 1000 510"
              role="img"
              aria-label="Interactive world map of Christmas traditions by country"
              data-testid="world-atlas-svg"
              className="block h-auto w-full select-none"
            >
              <rect x="0" y="0" width="1000" height="510" fill="#F2EDE4" />
              <path d={graticulePath} fill="none" stroke="#E4DDD2" strokeWidth="0.6" />

              <g>
                {worldFeatures.map((geo: Feature<Geometry, { name?: string }>, idx: number) => {
                  const d = pathGenerator(geo) ?? '';
                  if (!d) return null;
                  const match = findCountryForGeometry(
                    countries,
                    geo.id,
                    geo.properties?.name
                  );
                  const isDimmed =
                    match && zoomRegion !== 'All' && match.region !== zoomRegion;
                  const isActive =
                    match &&
                    (hoveredCountry?.id === match.id || selectedCountryId === match.id);
                  const fill = match
                    ? getFillColor(match.holidayStatus, Boolean(isActive))
                    : '#E2DBD0';

                  return (
                    <path
                      key={String(geo.id ?? geo.properties?.name ?? idx)}
                      d={d}
                      fill={fill}
                      fillOpacity={isDimmed ? 0.25 : isActive ? 1 : 0.88}
                      stroke="#FBF9F5"
                      strokeWidth={isActive ? 1.2 : 0.55}
                      className={
                        match
                          ? 'cursor-pointer transition-opacity duration-150 hover:opacity-100 focus:outline-none'
                          : ''
                      }
                      tabIndex={match ? 0 : undefined}
                      role={match ? 'button' : undefined}
                      aria-label={
                        match
                          ? `Inspect Christmas traditions in ${match.name}`
                          : undefined
                      }
                      onMouseEnter={() => {
                        if (match) setHoveredCountry(match);
                      }}
                      onFocus={() => {
                        if (match) setHoveredCountry(match);
                      }}
                      onClick={() => {
                        if (match) onSelectCountry(match);
                      }}
                      onKeyDown={(e) => {
                        if (match && (e.key === 'Enter' || e.key === ' ')) {
                          e.preventDefault();
                          onSelectCountry(match);
                        }
                      }}
                    />
                  );
                })}
              </g>

              <g>
                {microstates.map((country) => {
                  const coords = projection(country.coordinates);
                  if (!coords) return null;
                  const [cx, cy] = coords;
                  if (cx < 0 || cx > 1000 || cy < 0 || cy > 510) return null;
                  const isActive =
                    hoveredCountry?.id === country.id || selectedCountryId === country.id;
                  return (
                    <circle
                      key={country.id}
                      cx={cx}
                      cy={cy}
                      r={isActive ? 5 : zoomRegion === 'All' ? 3.3 : 4.2}
                      fill={getFillColor(country.holidayStatus, isActive)}
                      stroke="#FBF9F5"
                      strokeWidth={1.2}
                      tabIndex={0}
                      role="button"
                      aria-label={`Inspect Christmas traditions in ${country.name}`}
                      className="cursor-pointer transition-transform duration-150 focus:outline-none"
                      onMouseEnter={() => setHoveredCountry(country)}
                      onFocus={() => setHoveredCountry(country)}
                      onClick={() => onSelectCountry(country)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' || e.key === ' ') {
                          e.preventDefault();
                          onSelectCountry(country);
                        }
                      }}
                    />
                  );
                })}
              </g>
            </svg>
          </div>

          <div className="flex flex-col gap-4 border-t border-[#E2DBD0] bg-[#FBF9F5] px-5 py-4 lg:flex-row lg:items-center lg:justify-between">
            <div className="flex flex-wrap items-center gap-x-5 gap-y-2 text-xs text-[#44403C]">
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-xs bg-[#14532D]" aria-hidden="true" />
                <span>Public Holiday</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-xs bg-[#B45309]" aria-hidden="true" />
                <span>Observed / Minority</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-xs bg-[#9A3412]" aria-hidden="true" />
                <span>Cultural / Secular</span>
              </span>
              <span className="inline-flex items-center gap-2">
                <span className="h-3 w-3 rounded-xs bg-[#D6CFC4]" aria-hidden="true" />
                <span>Not Officially Celebrated</span>
              </span>
            </div>

            {inspectedCountry && (
              <div className="flex flex-wrap items-center justify-between gap-4 border-t border-[#E2DBD0] pt-3 lg:border-t-0 lg:pt-0">
                <div className="text-xs text-[#44403C]">
                  <span className="font-mono text-[#78716C]">
                    {getAccessionCode(inspectedCountry)}
                  </span>
                  <span aria-hidden="true"> · </span>
                  <strong className="font-semibold text-[#1C1917]">
                    {inspectedCountry.name}
                  </strong>
                  <span aria-hidden="true"> · </span>
                  <span>{inspectedCountry.holidayStatus}</span>
                  <span aria-hidden="true"> · </span>
                  <span className="italic">{inspectedCountry.greeting}</span>
                </div>
                <button
                  type="button"
                  onClick={() => onSelectCountry(inspectedCountry)}
                  className="rounded border border-[#D6CFC4] bg-[#F3EFE7] px-3 py-1 text-xs font-medium text-[#1C1917] whitespace-nowrap shrink-0 transition-colors duration-150 hover:border-[#9A3412] hover:text-[#9A3412] cursor-pointer"
                >
                  Open Monograph
                </button>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
