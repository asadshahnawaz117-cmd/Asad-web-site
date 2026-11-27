import type { AdventureCity } from '../data/travelData';

interface StampIllustrationProps {
  type: AdventureCity['illustrationKey'];
}

export function StampIllustration({ type }: StampIllustrationProps) {
  switch (type) {
    case 'paris':
      return (
        <svg viewBox="0 0 220 150" className="w-full h-full" aria-hidden="true">
          <rect width="220" height="150" fill="#EFF6FF" />
          <circle cx="164" cy="40" r="14" fill="#FDE68A" />
          <path d="M25 46 Q42 36 62 46 Q74 40 88 48 L25 48 Z" fill="#FFFFFF" />
          <path d="M135 58 Q150 50 166 58 Q176 52 190 60 L135 60 Z" fill="#FFFFFF" />
          <rect y="122" width="220" height="28" fill="#86EFAC" />
          {/* Eiffel Tower */}
          <path d="M107 16 L113 16 L118 68 L138 126 L124 126 Q110 102 96 126 L82 126 L102 68 Z" fill="#334155" />
          <rect x="97" y="68" width="26" height="5" fill="#1E293B" />
          <rect x="91" y="94" width="38" height="6" fill="#1E293B" />
          <rect x="109" y="6" width="2" height="12" fill="#1E293B" />
          {/* Park Trees */}
          <circle cx="52" cy="112" r="14" fill="#22C55E" />
          <circle cx="68" cy="116" r="11" fill="#16A34A" />
          <circle cx="158" cy="113" r="13" fill="#22C55E" />
          <circle cx="174" cy="117" r="10" fill="#15803D" />
        </svg>
      );
    case 'newyork':
      return (
        <svg viewBox="0 0 220 150" className="w-full h-full" aria-hidden="true">
          <rect width="220" height="150" fill="#F0F9FF" />
          <path d="M30 42 Q48 34 65 44 L30 44 Z" fill="#FFFFFF" />
          <path d="M148 36 Q168 26 188 38 L148 38 Z" fill="#FFFFFF" />
          {/* Skyline silhouette */}
          <rect x="18" y="88" width="18" height="40" fill="#CBD5E1" />
          <rect x="40" y="76" width="20" height="52" fill="#94A3B8" opacity="0.45" />
          <rect x="164" y="80" width="22" height="48" fill="#94A3B8" opacity="0.45" />
          <rect x="190" y="92" width="16" height="36" fill="#CBD5E1" />
          <rect y="124" width="220" height="26" fill="#38BDF8" />
          {/* Pedestal */}
          <rect x="92" y="100" width="36" height="24" rx="2" fill="#D97706" />
          <rect x="86" y="116" width="48" height="8" fill="#B45309" />
          {/* Statue of Liberty */}
          <path d="M101 52 L119 52 L123 100 L97 100 Z" fill="#14B8A6" />
          <circle cx="110" cy="44" r="6.5" fill="#14B8A6" />
          {/* Crown rays */}
          <path d="M102 38 L99 31 M106 37 L105 29 M110 36 L110 28 M114 37 L115 29 M118 38 L121 31" stroke="#0D9488" strokeWidth="1.5" strokeLinecap="round" />
          {/* Torch arm */}
          <path d="M103 58 L90 36" stroke="#14B8A6" strokeWidth="4" strokeLinecap="round" />
          <circle cx="89" cy="31" r="4" fill="#F59E0B" />
        </svg>
      );
    case 'seoul':
      return (
        <svg viewBox="0 0 220 150" className="w-full h-full" aria-hidden="true">
          <rect width="220" height="150" fill="#FFFBEB" />
          {/* Distant mountain */}
          <path d="M10 118 Q68 58 125 112 Q165 72 215 118 Z" fill="#CBD5E1" opacity="0.55" />
          <rect y="118" width="220" height="32" fill="#E2E8F0" />
          {/* Gyeongbokgung Palace */}
          <rect x="44" y="106" width="132" height="14" fill="#94A3B8" />
          <rect x="58" y="84" width="104" height="22" fill="#B91C1C" />
          <rect x="74" y="88" width="14" height="14" fill="#1E293B" />
          <rect x="103" y="88" width="14" height="14" fill="#1E293B" />
          <rect x="132" y="88" width="14" height="14" fill="#1E293B" />
          {/* Lower tiered roof */}
          <path d="M40 84 Q110 74 180 84 L168 72 Q110 66 52 72 Z" fill="#0F172A" />
          {/* Upper tier */}
          <rect x="74" y="56" width="72" height="16" fill="#DC2626" />
          <path d="M58 56 Q110 44 162 56 L146 42 Q110 34 74 42 Z" fill="#1E293B" />
          <path d="M58 56 L162 56" stroke="#F59E0B" strokeWidth="2" />
          <path d="M40 84 L180 84" stroke="#F59E0B" strokeWidth="2" />
        </svg>
      );
    case 'bali':
      return (
        <svg viewBox="0 0 220 150" className="w-full h-full" aria-hidden="true">
          <rect width="220" height="150" fill="#ECFEFF" />
          <circle cx="110" cy="48" r="18" fill="#FDE047" />
          <path d="M0 108 Q55 72 110 102 Q165 68 220 108 L220 120 L0 120 Z" fill="#34D399" opacity="0.55" />
          <rect y="114" width="220" height="36" fill="#06B6D4" />
          {/* Bali Split Temple Gate (Candi Bentar) */}
          <path d="M62 114 L76 46 L94 46 L94 114 Z" fill="#475569" />
          <path d="M126 114 L126 46 L144 46 L158 114 Z" fill="#475569" />
          <rect x="72" y="64" width="24" height="4" fill="#334155" />
          <rect x="124" y="64" width="24" height="4" fill="#334155" />
          <rect x="68" y="84" width="28" height="4" fill="#334155" />
          <rect x="124" y="84" width="28" height="4" fill="#334155" />
          {/* Palms */}
          <path d="M36 114 Q40 88 32 70" stroke="#78350F" strokeWidth="3" fill="none" />
          <path d="M32 70 Q16 66 12 78 M32 70 Q24 56 38 56 M32 70 Q48 64 52 76" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none" />
          <path d="M184 114 Q180 88 188 70" stroke="#78350F" strokeWidth="3" fill="none" />
          <path d="M188 70 Q172 64 168 76 M188 70 Q196 56 182 56 M188 70 Q204 66 208 78" stroke="#16A34A" strokeWidth="3" strokeLinecap="round" fill="none" />
        </svg>
      );
    case 'tokyo':
      return (
        <svg viewBox="0 0 220 150" className="w-full h-full" aria-hidden="true">
          <rect width="220" height="150" fill="#FEF2F2" />
          <circle cx="158" cy="46" r="16" fill="#FCA5A5" />
          <rect y="122" width="220" height="28" fill="#E2E8F0" />
          {/* Tokyo Tower */}
          <path d="M107 18 L113 18 L138 122 L123 122 L110 92 L97 122 L82 122 Z" fill="#EF4444" />
          <rect x="96" y="68" width="28" height="6" fill="#FFFFFF" />
          <rect x="90" y="92" width="40" height="6" fill="#FFFFFF" />
          <circle cx="48" cy="108" r="14" fill="#F9A8D4" />
          <circle cx="174" cy="110" r="12" fill="#F9A8D4" />
        </svg>
      );
    case 'santorini':
      return (
        <svg viewBox="0 0 220 150" className="w-full h-full" aria-hidden="true">
          <rect width="220" height="150" fill="#E0F2FE" />
          <rect y="110" width="220" height="40" fill="#0284C7" />
          <rect x="48" y="72" width="68" height="42" rx="4" fill="#FFFFFF" />
          <rect x="112" y="84" width="56" height="30" rx="4" fill="#F8FAFC" />
          <path d="M62 72 A20 20 0 0 1 102 72 Z" fill="#1D4ED8" />
          <path d="M124 84 A16 16 0 0 1 156 84 Z" fill="#2563EB" />
          <rect x="81" y="42" width="2" height="12" fill="#1D4ED8" />
          <rect x="77" y="46" width="10" height="2" fill="#1D4ED8" />
        </svg>
      );
    case 'rome':
      return (
        <svg viewBox="0 0 220 150" className="w-full h-full" aria-hidden="true">
          <rect width="220" height="150" fill="#FFF7ED" />
          <circle cx="170" cy="40" r="14" fill="#FDBA74" />
          <rect y="122" width="220" height="28" fill="#D6D3D1" />
          {/* Colosseum */}
          <path d="M46 122 L46 68 L112 68 L112 80 L174 80 L174 122 Z" fill="#D97706" opacity="0.82" />
          {[56, 74, 92, 118, 136, 154].map((x) => (
            <rect key={x} x={x} y="92" width="10" height="18" rx="5" fill="#78350F" opacity="0.55" />
          ))}
          {[56, 74, 92].map((x) => (
            <rect key={`t-${x}`} x={x} y="74" width="10" height="12" rx="5" fill="#78350F" opacity="0.55" />
          ))}
        </svg>
      );
    case 'kyoto':
      return (
        <svg viewBox="0 0 220 150" className="w-full h-full" aria-hidden="true">
          <rect width="220" height="150" fill="#ECFDF5" />
          <rect y="120" width="220" height="30" fill="#CBD5E1" />
          {/* Vermilion Torii Gate */}
          <rect x="74" y="48" width="10" height="72" fill="#DC2626" />
          <rect x="136" y="48" width="10" height="72" fill="#DC2626" />
          <path d="M56 44 Q110 52 164 44 L168 38 Q110 46 52 38 Z" fill="#1E293B" />
          <rect x="64" y="54" width="92" height="7" fill="#DC2626" />
          <rect x="68" y="68" width="84" height="5" fill="#DC2626" />
        </svg>
      );
  }
}
