import { useState } from 'react';
import { ArrowLeft, ArrowRight, Play } from 'lucide-react';
import { ADVENTURE_CITIES, KAYAK_IMAGE, type AdventureCity } from '../data/travelData';
import { StampIllustration } from './StampIllustrations';
import { DestinationImage } from './DestinationImage';

interface AdventureAndShowcaseProps {
  onSelectCity: (city: AdventureCity) => void;
  onBookNow: () => void;
  onOpenShowcaseReel: () => void;
}

export function AdventureAndShowcase({
  onSelectCity,
  onBookNow,
  onOpenShowcaseReel,
}: AdventureAndShowcaseProps) {
  const [startIndex, setStartIndex] = useState(0);

  const visibleCities = Array.from({ length: 4 }, (_, offset) => {
    const idx = (startIndex + offset) % ADVENTURE_CITIES.length;
    return ADVENTURE_CITIES[idx];
  });

  const handlePrev = () => {
    setStartIndex((prev) => (prev - 1 + ADVENTURE_CITIES.length) % ADVENTURE_CITIES.length);
  };

  const handleNext = () => {
    setStartIndex((prev) => (prev + 1) % ADVENTURE_CITIES.length);
  };

  return (
    <>
      {/* Let's go on an adventure — Postage Stamp Carousel */}
      <section id="adventure" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="text-center max-w-xl mx-auto mb-12">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            Let&apos;s go on an adventure
          </h2>
          <p className="mt-2.5 text-base text-slate-500">
            Find and book a great experience.
          </p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
          {visibleCities.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => onSelectCity(item)}
              className="group relative bg-slate-50 rounded-2xl p-4 border border-slate-200/80 hover:border-[#1496D4]/50 hover:shadow-md transition-all duration-200 text-center focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4]"
            >
              {/* Circular Postage Cancellation Seal */}
              <div
                aria-hidden="true"
                className="w-14 h-14 rounded-full border border-dashed border-[#1496D4]/60 bg-white/95 flex flex-col items-center justify-center absolute top-2 left-2 z-10 -rotate-12 shadow-xs"
              >
                <span className="text-[7px] font-bold tracking-wide text-[#1496D4] leading-tight text-center px-1">
                  ASAD WEB SITE
                </span>
                <span className="text-[8px] font-semibold text-slate-500 tabular-nums">
                  {item.postmarkCode}
                </span>
              </div>

              {/* Inner Stamp Artwork */}
              <div className="bg-white p-2 rounded-xl border border-slate-200/70 shadow-2xs">
                <div className="aspect-[11/8] rounded-lg overflow-hidden">
                  <StampIllustration type={item.illustrationKey} />
                </div>
                <div className="pt-3 pb-1">
                  <div className="font-display text-base font-extrabold tracking-[0.14em] text-slate-900 group-hover:text-[#1496D4] transition-colors">
                    {item.city}
                  </div>
                  <div className="mt-0.5 text-xs text-slate-500 tabular-nums">
                    {item.experiencesCount} experiences · From ${item.startingPrice}
                  </div>
                </div>
              </div>
            </button>
          ))}
        </div>

        {/* Carousel Navigation Arrows */}
        <div className="mt-8 flex items-center justify-center gap-3">
          <button
            type="button"
            onClick={handlePrev}
            aria-label="Previous adventure destinations"
            className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:border-[#1496D4] hover:text-[#1496D4] text-slate-600 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4]"
          >
            <ArrowLeft className="w-4 h-4" />
          </button>
          <button
            type="button"
            onClick={handleNext}
            aria-label="Next adventure destinations"
            className="w-10 h-10 rounded-full border border-slate-200 bg-white hover:border-[#1496D4] hover:text-[#1496D4] text-slate-600 flex items-center justify-center transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4]"
          >
            <ArrowRight className="w-4 h-4" />
          </button>
        </div>
      </section>

      {/* Book tickets and go now! Media Showcase */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="flex flex-wrap items-center justify-between gap-4 mb-8">
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            Book tickets and go now!
          </h2>

          <button
            type="button"
            onClick={onBookNow}
            className="px-6 py-3 rounded-xl bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1496D4]"
          >
            Book now
          </button>
        </div>

        <div className="relative aspect-[16/9] max-h-[540px] w-full rounded-[28px] overflow-hidden bg-slate-100 shadow-lg group">
          <DestinationImage
            src={KAYAK_IMAGE}
            alt="Aerial view of an orange kayak gliding over crystal clear turquoise tropical reef water"
            fallbackTheme="island"
            className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-[1.02]"
          />
          <div
            className="absolute inset-0 bg-slate-950/15 group-hover:bg-slate-950/25 transition-colors"
            aria-hidden="true"
          />

          <button
            type="button"
            onClick={onOpenShowcaseReel}
            aria-label="Watch destination highlights film"
            className="absolute inset-0 m-auto w-20 h-20 rounded-full bg-white/30 backdrop-blur-md border border-white/60 text-white flex items-center justify-center shadow-xl hover:scale-105 hover:bg-white/40 transition-all duration-200 focus-visible:outline-none focus-visible:ring-4 focus-visible:ring-white"
          >
            <Play className="w-8 h-8 fill-white ml-1" />
          </button>
        </div>
      </section>
    </>
  );
}
