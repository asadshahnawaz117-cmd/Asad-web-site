import { useState, useMemo } from 'react';
import { MapPin, Star, SlidersHorizontal, X } from 'lucide-react';
import {
  EXPLORE_CATEGORIES,
  EXPLORE_DESTINATIONS,
  type Destination,
  type ExploreCategory,
} from '../data/travelData';
import { DestinationImage } from './DestinationImage';

interface ExploreSectionProps {
  searchFilterQuery: string;
  onClearSearchFilter: () => void;
  onSelectDestination: (dest: Destination) => void;
}

type SortOption = 'recommended' | 'price-asc' | 'price-desc' | 'rating';

export function ExploreSection({
  searchFilterQuery,
  onClearSearchFilter,
  onSelectDestination,
}: ExploreSectionProps) {
  const [selectedCategory, setSelectedCategory] = useState<ExploreCategory>('Popular destination');
  const [filtersOpen, setFiltersOpen] = useState(false);
  const [maxPrice, setMaxPrice] = useState(200);
  const [minRating, setMinRating] = useState<number>(0);
  const [sortBy, setSortBy] = useState<SortOption>('recommended');
  const [showAll, setShowAll] = useState(false);

  const filteredDestinations = useMemo(() => {
    const query = searchFilterQuery.trim().toLowerCase();

    const list = EXPLORE_DESTINATIONS.filter((dest) => {
      const matchesCategory = dest.categories.includes(selectedCategory);
      const matchesPrice = dest.pricePerPax <= maxPrice;
      const matchesRating = dest.rating >= minRating;
      const matchesQuery =
        !query ||
        dest.name.toLowerCase().includes(query) ||
        dest.location.toLowerCase().includes(query) ||
        dest.country.toLowerCase().includes(query);

      return matchesCategory && matchesPrice && matchesRating && matchesQuery;
    });

    if (sortBy === 'price-asc') {
      return [...list].sort((a, b) => a.pricePerPax - b.pricePerPax);
    }
    if (sortBy === 'price-desc') {
      return [...list].sort((a, b) => b.pricePerPax - a.pricePerPax);
    }
    if (sortBy === 'rating') {
      return [...list].sort((a, b) => b.rating - a.rating);
    }
    return list;
  }, [selectedCategory, maxPrice, minRating, sortBy, searchFilterQuery]);

  const visibleDestinations = showAll
    ? filteredDestinations
    : filteredDestinations.slice(0, 6);

  const hasMore = filteredDestinations.length > 6;

  return (
    <section id="explore" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
      <div className="flex flex-col md:flex-row md:items-end justify-between gap-6 mb-8">
        <div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
            Explore more
          </h2>
          <p className="mt-2 text-base text-slate-500">
            Let&apos;s go on an adventure
          </p>
        </div>

        <p className="text-sm text-slate-500 max-w-md leading-relaxed">
          All-inclusive vacations and flights to the Caribbean, Indonesia, and more than 1,300 destinations worldwide. Let&apos;s explore now.
        </p>
      </div>

      {/* Category Filter Bar + Filters Button */}
      <div className="flex flex-wrap items-center justify-between gap-4 mb-6">
        <div className="flex items-center gap-2 overflow-x-auto pb-1">
          {EXPLORE_CATEGORIES.map((category) => {
            const active = selectedCategory === category;
            return (
              <button
                key={category}
                type="button"
                onClick={() => {
                  setSelectedCategory(category);
                  setShowAll(false);
                }}
                className={`px-4 py-2 rounded-lg text-sm font-medium transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4] ${
                  active
                    ? 'bg-slate-900 text-white'
                    : 'bg-slate-100 text-slate-600 hover:bg-slate-200/80 hover:text-slate-950'
                }`}
              >
                {category}
              </button>
            );
          })}
        </div>

        <button
          type="button"
          onClick={() => setFiltersOpen((prev) => !prev)}
          aria-expanded={filtersOpen}
          className={`inline-flex items-center gap-2 px-4 py-2 rounded-lg border text-sm font-medium transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4] ${
            filtersOpen
              ? 'border-[#1496D4] bg-[#E6F5FC] text-[#0E7DB4]'
              : 'border-slate-200 bg-white text-slate-700 hover:bg-slate-50'
          }`}
        >
          <span>Filters</span>
          <SlidersHorizontal className="w-4 h-4" />
        </button>
      </div>

      {/* Active Search Banner (if triggered from Hero Search) */}
      {searchFilterQuery && (
        <div className="mb-6 flex flex-wrap items-center justify-between gap-3 px-4 py-3 rounded-xl bg-[#E6F5FC] border border-[#1496D4]/20 text-sm">
          <span className="text-slate-800">
            Showing stays &amp; trips matching{' '}
            <strong className="font-semibold text-[#0E7DB4]">
              &ldquo;{searchFilterQuery}&rdquo;
            </strong>
          </span>
          <button
            type="button"
            onClick={onClearSearchFilter}
            className="inline-flex items-center gap-1 text-xs font-semibold text-[#0E7DB4] hover:text-slate-900"
          >
            <X className="w-3.5 h-3.5" />
            Clear search
          </button>
        </div>
      )}

      {/* Collapsible Filter Controls */}
      {filtersOpen && (
        <div className="mb-8 p-5 rounded-2xl bg-slate-50 border border-slate-200 grid grid-cols-1 sm:grid-cols-3 gap-6">
          <div>
            <div className="flex items-center justify-between text-xs font-semibold text-slate-700 mb-2">
              <label htmlFor="price-range">Max Price per Person</label>
              <span className="tabular-nums text-[#1496D4]">${maxPrice}/Pax</span>
            </div>
            <input
              id="price-range"
              type="range"
              min={120}
              max={200}
              step={4}
              value={maxPrice}
              onChange={(e) => setMaxPrice(Number(e.target.value))}
              className="w-full accent-[#1496D4]"
            />
          </div>

          <div>
            <label
              htmlFor="rating-select"
              className="block text-xs font-semibold text-slate-700 mb-2"
            >
              Minimum Rating
            </label>
            <select
              id="rating-select"
              value={minRating}
              onChange={(e) => setMinRating(Number(e.target.value))}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
            >
              <option value={0}>Any rating</option>
              <option value={4.8}>4.8 &amp; up</option>
              <option value={4.9}>4.9 &amp; up</option>
            </select>
          </div>

          <div>
            <label
              htmlFor="sort-select"
              className="block text-xs font-semibold text-slate-700 mb-2"
            >
              Sort Results
            </label>
            <select
              id="sort-select"
              value={sortBy}
              onChange={(e) => setSortBy(e.target.value as SortOption)}
              className="w-full px-3 py-2 rounded-lg border border-slate-200 bg-white text-sm text-slate-800 focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
            >
              <option value="recommended">Recommended</option>
              <option value="price-asc">Price: Low to High</option>
              <option value="price-desc">Price: High to Low</option>
              <option value="rating">Highest Rated</option>
            </select>
          </div>
        </div>
      )}

      {/* Results Grid */}
      {visibleDestinations.length === 0 ? (
        <div className="py-16 text-center rounded-2xl border border-slate-200 bg-slate-50/70">
          <p className="text-base font-semibold text-slate-800">
            No destinations match your current filters.
          </p>
          <p className="mt-1 text-sm text-slate-500">
            Try resetting the price slider or switching categories.
          </p>
          <button
            type="button"
            onClick={() => {
              setSelectedCategory('Popular destination');
              setMaxPrice(200);
              setMinRating(0);
              onClearSearchFilter();
            }}
            className="mt-4 px-5 py-2.5 rounded-xl bg-[#1496D4] text-white text-sm font-semibold hover:bg-[#0E7DB4] transition-colors"
          >
            Reset All Filters
          </button>
        </div>
      ) : (
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-7">
          {visibleDestinations.map((dest) => (
            <button
              key={dest.id}
              type="button"
              onClick={() => onSelectDestination(dest)}
              className="group text-left focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4] rounded-2xl"
            >
              <div className="relative aspect-[4/3] rounded-2xl overflow-hidden bg-slate-100">
                <DestinationImage
                  src={dest.image}
                  alt={`${dest.name} — ${dest.location}`}
                  fallbackTheme={dest.fallbackTheme}
                  className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-105"
                />
                <span className="absolute top-3 right-3 inline-flex items-center gap-1 px-2.5 py-1 rounded-md bg-white/95 text-slate-900 text-xs font-bold shadow-sm tabular-nums">
                  <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {dest.rating.toFixed(1)}
                </span>
              </div>

              <div className="mt-3.5 flex items-start justify-between gap-4 px-0.5">
                <div className="min-w-0">
                  <h3 className="font-display text-lg font-bold text-slate-950 group-hover:text-[#1496D4] transition-colors truncate">
                    {dest.name}
                  </h3>
                  <div className="mt-1 flex items-center gap-1.5 text-sm text-slate-500">
                    <MapPin className="w-3.5 h-3.5 text-[#1496D4] shrink-0" />
                    <span className="truncate">{dest.location}</span>
                  </div>
                </div>

                <div className="text-right shrink-0 pt-0.5">
                  <span className="font-display text-lg font-extrabold text-slate-950 tabular-nums">
                    ${dest.pricePerPax}
                  </span>
                  <span className="text-xs font-medium text-slate-500">/Pax</span>
                </div>
              </div>
            </button>
          ))}
        </div>
      )}

      {/* Show More / Less Button */}
      {hasMore && (
        <div className="mt-10 text-center">
          <button
            type="button"
            onClick={() => setShowAll((prev) => !prev)}
            className="px-6 py-2.5 rounded-xl border border-slate-200 bg-white hover:bg-slate-50 text-sm font-semibold text-slate-800 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4]"
          >
            {showAll ? 'Show less' : 'Show more'}
          </button>
        </div>
      )}
    </section>
  );
}
