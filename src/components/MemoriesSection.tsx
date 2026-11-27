import { useState } from 'react';
import { Star } from 'lucide-react';
import { MEMORIES_IMAGE, MEMORY_STEPS } from '../data/travelData';
import { DestinationImage } from './DestinationImage';

interface MemoriesSectionProps {
  onStartExplore: () => void;
}

const AVATAR_INITIALS_BG = [
  'bg-sky-100 text-sky-800',
  'bg-amber-100 text-amber-800',
  'bg-emerald-100 text-emerald-800',
];

export function MemoriesSection({ onStartExplore }: MemoriesSectionProps) {
  const [activeStepId, setActiveStepId] = useState<string>(MEMORY_STEPS[0].id);

  return (
    <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-20">
      <div className="text-center max-w-2xl mx-auto mb-12 sm:mb-16">
        <h2 className="font-display text-3xl sm:text-4xl font-bold tracking-tight text-slate-950 text-balance">
          Travel to make sweet memories
        </h2>
        <p className="mt-2.5 text-base text-slate-500">
          Find trips that fit a flexible lifestyle
        </p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
        {/* Left: Numbered Editorial List */}
        <div className="lg:col-span-6 flex flex-col justify-between space-y-6 py-2">
          <div className="space-y-6">
            {MEMORY_STEPS.map((step) => {
              const isActive = activeStepId === step.id;
              return (
                <button
                  key={step.id}
                  type="button"
                  onClick={() => setActiveStepId(step.id)}
                  className={`w-full text-left p-4 -mx-4 rounded-2xl transition-colors duration-150 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4] ${
                    isActive ? 'bg-slate-50' : 'hover:bg-slate-50/60'
                  }`}
                >
                  <span
                    className={`inline-flex items-center justify-center px-2.5 py-1 rounded-md text-xs font-bold tabular-nums transition-colors ${
                      isActive
                        ? 'bg-[#1496D4] text-white'
                        : 'bg-[#E6F5FC] text-[#0E7DB4]'
                    }`}
                  >
                    {step.number}
                  </span>
                  <h3 className="mt-3 font-display text-xl font-bold text-slate-950">
                    {step.title}
                  </h3>
                  <p className="mt-1.5 text-sm text-slate-500 leading-relaxed max-w-md">
                    {step.description}
                  </p>
                </button>
              );
            })}
          </div>

          <div className="pt-2">
            <button
              type="button"
              onClick={onStartExplore}
              className="px-6 py-3 rounded-xl bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1496D4]"
            >
              Start your explore
            </button>
          </div>
        </div>

        {/* Right: Tall Scenic Photo with 3 Floating Traveler Rating Cards */}
        <div className="lg:col-span-6 relative flex items-center justify-center">
          <div className="relative w-full max-w-md lg:max-w-none h-[460px] sm:h-[520px] rounded-[28px] overflow-visible">
            <div className="w-full h-full rounded-[28px] overflow-hidden shadow-lg bg-slate-100">
              <DestinationImage
                src={MEMORIES_IMAGE}
                alt="Sunrise over Mount Bromo volcanic crater in East Java"
                fallbackTheme="mountain"
                className="w-full h-full object-cover"
              />
            </div>

            {/* Traveler Card 1 — Top Left */}
            <div
              onClick={() => setActiveStepId(MEMORY_STEPS[0].id)}
              className={`cursor-pointer absolute top-10 -left-3 sm:-left-6 bg-white rounded-xl px-3.5 py-2.5 shadow-lg border transition-transform duration-150 flex items-center gap-3 ${
                activeStepId === MEMORY_STEPS[0].id
                  ? 'border-[#1496D4] scale-[1.03]'
                  : 'border-slate-100 hover:scale-[1.02]'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-xs shrink-0 ${AVATAR_INITIALS_BG[0]}`}
              >
                KD
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 whitespace-nowrap">
                  {MEMORY_STEPS[0].reviewerName}
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 tabular-nums">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{MEMORY_STEPS[0].reviewerRating}</span>
                </div>
              </div>
            </div>

            {/* Traveler Card 2 — Middle Right */}
            <div
              onClick={() => setActiveStepId(MEMORY_STEPS[1].id)}
              className={`cursor-pointer absolute top-1/2 -translate-y-1/2 -right-3 sm:-right-6 bg-white rounded-xl px-3.5 py-2.5 shadow-lg border transition-transform duration-150 flex items-center gap-3 ${
                activeStepId === MEMORY_STEPS[1].id
                  ? 'border-[#1496D4] scale-[1.03]'
                  : 'border-slate-100 hover:scale-[1.02]'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-xs shrink-0 ${AVATAR_INITIALS_BG[1]}`}
              >
                HA
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 whitespace-nowrap">
                  {MEMORY_STEPS[1].reviewerName}
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 tabular-nums">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{MEMORY_STEPS[1].reviewerRating}</span>
                </div>
              </div>
            </div>

            {/* Traveler Card 3 — Bottom Left */}
            <div
              onClick={() => setActiveStepId(MEMORY_STEPS[2].id)}
              className={`cursor-pointer absolute bottom-12 -left-3 sm:-left-6 bg-white rounded-xl px-3.5 py-2.5 shadow-lg border transition-transform duration-150 flex items-center gap-3 ${
                activeStepId === MEMORY_STEPS[2].id
                  ? 'border-[#1496D4] scale-[1.03]'
                  : 'border-slate-100 hover:scale-[1.02]'
              }`}
            >
              <div
                className={`w-9 h-9 rounded-full flex items-center justify-center font-display font-bold text-xs shrink-0 ${AVATAR_INITIALS_BG[2]}`}
              >
                JZ
              </div>
              <div>
                <div className="text-xs font-bold text-slate-900 whitespace-nowrap">
                  {MEMORY_STEPS[2].reviewerName}
                </div>
                <div className="flex items-center gap-1 text-xs font-semibold text-slate-600 tabular-nums">
                  <Star className="w-3 h-3 fill-amber-400 text-amber-400" />
                  <span>{MEMORY_STEPS[2].reviewerRating}</span>
                </div>
              </div>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
