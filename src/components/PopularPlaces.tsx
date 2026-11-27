import { MapPin } from 'lucide-react';
import { POPULAR_PLACES, type Destination } from '../data/travelData';
import { DestinationImage } from './DestinationImage';

interface PopularPlacesProps {
  onSelectDestination: (dest: Destination) => void;
}

export function PopularPlaces({ onSelectDestination }: PopularPlacesProps) {
  return (
    <section id="popular" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-10">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            Popular Place
          </h2>
          <p className="mt-2 text-base text-slate-500">
            Let&apos;s enjoy this heaven on earth
          </p>
        </div>

        <p className="text-sm text-slate-500 max-w-md leading-relaxed">
          Many places are very famous, beautiful, clean, and will give a very deep impression to visitors and will make them come back.
        </p>
      </div>

      <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
        {POPULAR_PLACES.map((place) => (
          <button
            key={place.id}
            type="button"
            onClick={() => onSelectDestination(place)}
            className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4] rounded-2xl"
          >
            <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100">
              <DestinationImage
                src={place.image}
                alt={`${place.name} in ${place.location}`}
                fallbackTheme={place.fallbackTheme}
                className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
              />
              {place.discountPercent && (
                <span className="absolute top-3 right-3 px-2.5 py-1 rounded-md bg-white/95 text-[#0E7DB4] text-xs font-bold tracking-tight shadow-sm tabular-nums">
                  {place.discountPercent}% OFF
                </span>
              )}
            </div>

            <div className="mt-3.5 px-0.5">
              <h3 className="font-display text-lg font-bold text-slate-950 group-hover:text-[#1496D4] transition-colors truncate">
                {place.name}
              </h3>
              <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                <MapPin className="w-3.5 h-3.5 text-[#1496D4] shrink-0" />
                <span className="truncate">{place.location}</span>
              </div>
            </div>
          </button>
        ))}
      </div>
    </section>
  );
}
