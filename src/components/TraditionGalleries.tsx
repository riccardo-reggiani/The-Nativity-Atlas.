import { useState } from 'react';
import { ArrowRight, Flame, Sparkles, UtensilsCrossed } from 'lucide-react';
import type { TraditionTheme } from '../types/christmas';

interface TraditionGalleriesProps {
  onSelectTheme: (theme: TraditionTheme) => void;
}

interface GalleryItem {
  theme: TraditionTheme;
  figureLabel: string;
  title: string;
  subtitle: string;
  description: string;
  imageSrc: string;
  imageAlt: string;
  exemplars: string;
  FallbackIcon: typeof UtensilsCrossed;
}

const GALLERIES: GalleryItem[] = [
  {
    theme: 'Culinary Feasts',
    figureLabel: 'Fig. 2 — Culinary Heritage',
    title: 'Midnight Suppers & Sacred Breads',
    subtitle: '12-Dish Vigils · Earth Ovens · King Cakes',
    description:
      'From Poland’s meatless Wigilia carp and Italy’s Panettone to Venezuela’s plantain-wrapped Hallacas, Ethiopia’s spicy Doro Wat, and Pacific stone-pit Umu feasts, food carries the deepest memory of Christmas.',
    imageSrc: '/src/assets/images/theme_feast_table_1796141441865.jpg',
    imageAlt: 'Candlelit wooden table laid with panettone, powdered stollen, mulled wine, roasted chestnuts, and pomegranate seeds',
    exemplars: 'Poland · Italy · Venezuela · Ethiopia · Samoa',
    FallbackIcon: UtensilsCrossed,
  },
  {
    theme: 'Lanterns & Light',
    figureLabel: 'Fig. 3 — Illuminated Vigils',
    title: 'Star Lanterns, Candles & Night Parades',
    subtitle: 'Capiz Parols · Fanal Boats · Velitas',
    description:
      'In the darkest weeks of northern winter—or warm tropical nights—communities lift handmade light: Colombia’s sidewalk Velitas candles, Greenland’s window stars, Freetown’s lantern floats, and Manila’s capiz parols.',
    imageSrc: '/src/assets/images/theme_lantern_procession_1796141440338.jpg',
    imageAlt: 'Glowing star-shaped paper and shell Christmas lanterns hanging above a historic cobblestone street at twilight',
    exemplars: 'Philippines · Colombia · Sweden · Senegal · Sierra Leone',
    FallbackIcon: Flame,
  },
  {
    theme: 'Winter Folklore',
    figureLabel: 'Fig. 4 — Myth & Gift-Bearers',
    title: 'Yule Goats, Krampus & Folk Visitors',
    subtitle: 'Alpine Spirits · Old Man Bay · Befana',
    description:
      'Long before modern commercial Santa, winter folklore populated December with Alpine Krampus bells, Icelandic mountain Yule Lads, Catalan gift-pooping logs, and Liberia’s masked Old Man Bay.',
    imageSrc: '/src/assets/images/theme_folklore_woodcarving_1796141440632.jpg',
    imageAlt: 'Museum display of a hand-braided Scandinavian straw Yule goat beside a carved wooden winter mask on stone',
    exemplars: 'Iceland · Austria · Spain · Liberia · Czechia',
    FallbackIcon: Sparkles,
  },
];

export function TraditionGalleries({ onSelectTheme }: TraditionGalleriesProps) {
  const [failedImages, setFailedImages] = useState<Record<string, boolean>>({});

  return (
    <section id="themes" className="bg-[#FBF9F5] py-16">
      <div className="mx-auto max-w-7xl px-4 sm:px-6 lg:px-8">
        <div className="max-w-2xl">
          <p className="font-mono text-xs uppercase tracking-widest text-[#78716C]">
            Curatorial Galleries · Cross-Cultural Motifs
          </p>
          <h2
            className="mt-2 font-serif text-3xl font-semibold tracking-tight text-[#1C1917] sm:text-4xl"
            style={{ textWrap: 'balance' }}
          >
            Shared Threads Across Continents
          </h2>
          <p className="mt-3 text-sm leading-relaxed text-[#44403C]">
            Select any thematic exhibition below to filter the 200-country compendium by shared
            rituals, folklore archetypes, and culinary traditions.
          </p>
        </div>

        <div className="mt-10 grid grid-cols-1 gap-8 lg:grid-cols-3">
          {GALLERIES.map((item) => {
            const Icon = item.FallbackIcon;
            return (
              <article
                key={item.theme}
                className="flex flex-col justify-between border-t border-[#E2DBD0] pt-5"
              >
                <div>
                  <figure>
                    <div className="aspect-[4/3] overflow-hidden rounded-md border border-[#E2DBD0] bg-[#EBE6DF]">
                      {!failedImages[item.theme] ? (
                        <img
                          src={item.imageSrc}
                          alt={item.imageAlt}
                          referrerPolicy="no-referrer"
                          onError={() =>
                            setFailedImages((prev) => ({ ...prev, [item.theme]: true }))
                          }
                          className="h-full w-full object-cover"
                        />
                      ) : (
                        <div className="flex h-full w-full flex-col items-center justify-center p-6 text-center text-[#57534E]">
                          <Icon className="h-8 w-8 text-[#9A3412]" aria-hidden="true" />
                          <p className="mt-2 font-serif text-base text-[#1C1917]">{item.title}</p>
                        </div>
                      )}
                    </div>
                    <figcaption className="mt-2 font-serif text-xs italic text-[#57534E]">
                      {item.figureLabel} — {item.subtitle}
                    </figcaption>
                  </figure>

                  <h3 className="mt-4 font-serif text-2xl font-semibold text-[#1C1917]">
                    {item.title}
                  </h3>
                  <p className="mt-2 text-sm leading-relaxed text-[#44403C]">{item.description}</p>
                </div>

                <div className="mt-5 border-t border-[#E2DBD0] pt-4">
                  <p className="text-xs text-[#78716C]">{item.exemplars}</p>
                  <button
                    type="button"
                    onClick={() => onSelectTheme(item.theme)}
                    className="mt-3 inline-flex items-center gap-1.5 text-sm font-medium text-[#9A3412] whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#7C2D12] focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412] cursor-pointer"
                  >
                    <span>Filter Compendium by {item.theme}</span>
                    <ArrowRight className="h-4 w-4" aria-hidden="true" />
                  </button>
                </div>
              </article>
            );
          })}
        </div>
      </div>
    </section>
  );
}
