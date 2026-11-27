import { useState } from 'react';
import { Compass } from 'lucide-react';

interface DestinationImageProps {
  src?: string;
  alt: string;
  fallbackTheme?: 'coastal' | 'mountain' | 'palace' | 'island' | 'cliff' | 'city';
  className?: string;
}

const THEME_PALETTES = {
  coastal: {
    sky: ['#38BDF8', '#BAE6FD'],
    sea: '#0284C7',
    cliff: '#EA580C',
    accent: '#FDE047',
  },
  mountain: {
    sky: ['#0EA5E9', '#E0F2FE'],
    sea: '#047857',
    cliff: '#065F46',
    accent: '#FBBF24',
  },
  palace: {
    sky: ['#60A5FA', '#DBEAFE'],
    sea: '#2563EB',
    cliff: '#F8FAFC',
    accent: '#F59E0B',
  },
  island: {
    sky: ['#06B6D4', '#CFFAFE'],
    sea: '#0891B2',
    cliff: '#FDE68A',
    accent: '#10B981',
  },
  cliff: {
    sky: ['#3B82F6', '#BFDBFE'],
    sea: '#1D4ED8',
    cliff: '#15803D',
    accent: '#FFFFFF',
  },
  city: {
    sky: ['#38BDF8', '#E0F2FE'],
    sea: '#0369A1',
    cliff: '#E2E8F0',
    accent: '#F97316',
  },
};

export function DestinationImage({
  src,
  alt,
  fallbackTheme = 'coastal',
  className = '',
}: DestinationImageProps) {
  const [hasError, setHasError] = useState(false);

  if (!src || hasError) {
    const palette = THEME_PALETTES[fallbackTheme];
    return (
      <div
        role="img"
        aria-label={alt}
        className={`relative overflow-hidden flex items-center justify-center ${className}`}
        style={{
          background: `linear-gradient(180deg, ${palette.sky[0]} 0%, ${palette.sky[1]} 58%, ${palette.sea} 58%, #0369A1 100%)`,
        }}
      >
        <svg
          viewBox="0 0 400 300"
          className="w-full h-full object-cover"
          preserveAspectRatio="xMidYMid slice"
          aria-hidden="true"
        >
          <defs>
            <linearGradient id={`sky-${fallbackTheme}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor={palette.sky[0]} />
              <stop offset="100%" stopColor={palette.sky[1]} />
            </linearGradient>
            <linearGradient id={`sea-${fallbackTheme}`} x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0EA5E9" />
              <stop offset="100%" stopColor={palette.sea} />
            </linearGradient>
          </defs>
          <rect width="400" height="185" fill={`url(#sky-${fallbackTheme})`} />
          <circle cx="310" cy="64" r="24" fill={palette.accent} opacity="0.88" />
          <path
            d="M40 70 Q65 55 95 68 Q118 58 138 72 L40 72 Z"
            fill="#FFFFFF"
            opacity="0.7"
          />
          <rect y="185" width="400" height="115" fill={`url(#sea-${fallbackTheme})`} />
          {/* Cliffside village silhouette matching Sorrento / Amalfi coastal vista */}
          <path
            d="M0 190 L0 120 Q48 112 96 128 L168 152 Q212 162 246 188 Z"
            fill="#854D0E"
            opacity="0.78"
          />
          <path
            d="M0 190 L0 142 Q55 135 125 156 L195 188 Z"
            fill="#3F6212"
            opacity="0.75"
          />
          {/* Warm pastel cliff houses */}
          <rect x="26" y="95" width="32" height="32" rx="2" fill="#FED7AA" />
          <rect x="32" y="102" width="6" height="9" fill="#0F172A" opacity="0.35" />
          <rect x="44" y="102" width="6" height="9" fill="#0F172A" opacity="0.35" />
          <rect x="64" y="88" width="38" height="40" rx="2" fill="#FECACA" />
          <rect x="72" y="96" width="7" height="10" fill="#0F172A" opacity="0.35" />
          <rect x="86" y="96" width="7" height="10" fill="#0F172A" opacity="0.35" />
          <rect x="108" y="108" width="34" height="34" rx="2" fill="#FEF08A" />
          <rect x="116" y="116" width="6" height="9" fill="#0F172A" opacity="0.35" />
          <rect x="130" y="116" width="6" height="9" fill="#0F172A" opacity="0.35" />
          {/* Gentle water reflections */}
          <path d="M230 218 H345 M255 236 H360 M210 254 H320" stroke="#BAE6FD" strokeWidth="3" strokeLinecap="round" opacity="0.5" />
        </svg>
        <div className="sr-only">{alt}</div>
        <div className="absolute bottom-3 left-3 flex items-center gap-1.5 rounded-md bg-white/90 px-2 py-1 text-[11px] font-medium text-slate-700 shadow-sm">
          <Compass className="w-3.5 h-3.5 text-[#1496D4]" />
          <span>Coastal Vista</span>
        </div>
      </div>
    );
  }

  return (
    <img
      src={src}
      alt={alt}
      referrerPolicy="no-referrer"
      onError={() => setHasError(true)}
      className={className}
      loading="lazy"
    />
  );
}
