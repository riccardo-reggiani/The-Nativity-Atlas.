import { Shuffle } from 'lucide-react';

interface TopBarProps {
  onSurpriseCountry: () => void;
}

export function TopBar({ onSurpriseCountry }: TopBarProps) {
  return (
    <header className="sticky top-0 z-30 border-b border-[#E2DBD0] bg-[#FBF9F5]/95 backdrop-blur-sm">
      <div className="mx-auto flex max-w-7xl items-center justify-between gap-8 px-4 py-3.5 sm:px-6 lg:px-8">
        <a
          href="#top"
          className="font-serif text-xl font-semibold tracking-tight text-[#1C1917] whitespace-nowrap shrink-0 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
        >
          The Nativity Atlas
        </a>

        <nav
          aria-label="Primary sections"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-[#57534E]"
        >
          <a
            href="#world-map"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1C1917] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            World Map
          </a>
          <a
            href="#compendium"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1C1917] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            Compendium
          </a>
          <a
            href="#calendar"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1C1917] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            Calendar
          </a>
          <a
            href="#themes"
            className="whitespace-nowrap shrink-0 transition-colors duration-150 hover:text-[#1C1917] hover:underline underline-offset-4 focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#9A3412]"
          >
            Traditions
          </a>
        </nav>

        <button
          type="button"
          onClick={onSurpriseCountry}
          className="inline-flex items-center gap-2 rounded-md bg-[#14532D] px-4 py-2 text-xs font-medium text-[#FBF9F5] whitespace-nowrap shrink-0 transition-colors duration-150 hover:bg-[#114224] focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#14532D] cursor-pointer"
        >
          <Shuffle className="h-3.5 w-3.5" aria-hidden="true" />
          <span>Surprise Country</span>
        </button>
      </div>
    </header>
  );
}
