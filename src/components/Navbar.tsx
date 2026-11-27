import { useState } from 'react';
import { Menu, X, LogOut } from 'lucide-react';

interface NavbarProps {
  userName: string | null;
  bookingsCount: number;
  onOpenAuth: () => void;
  onOpenBookings: () => void;
  onSignOut: () => void;
}

const NAV_LINKS = [
  { label: 'Home', href: '#home' },
  { label: 'Ticket', href: '#popular' },
  { label: 'Explore', href: '#explore' },
  { label: 'Activity', href: '#adventure' },
];

export function Navbar({
  userName,
  bookingsCount,
  onOpenAuth,
  onOpenBookings,
  onSignOut,
}: NavbarProps) {
  const [mobileOpen, setMobileOpen] = useState(false);

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 h-16 md:h-20 flex items-center justify-between gap-8">
        {/* Zone 1: Brand Wordmark */}
        <a
          href="#home"
          className="font-display text-2xl font-extrabold tracking-tight text-[#1496D4] whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4] rounded-md"
        >
          Asad Web Site
        </a>

        {/* Zone 2: Concise Navigation Links */}
        <nav aria-label="Primary" className="hidden md:flex items-center gap-8">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              className="text-sm font-medium text-slate-600 hover:text-slate-950 transition-colors duration-150 whitespace-nowrap shrink-0 relative py-1 after:content-[''] after:absolute after:left-0 after:bottom-0 after:w-0 after:h-0.5 after:bg-[#1496D4] hover:after:w-full after:transition-all after:duration-200 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4] rounded"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Zone 3: Single Primary Action */}
        <div className="flex items-center gap-3 shrink-0">
          {userName ? (
            <div className="hidden md:flex items-center gap-2 shrink-0">
              <button
                type="button"
                onClick={onOpenBookings}
                className="inline-flex items-center gap-2 px-4 py-2.5 rounded-lg bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1496D4]"
              >
                <span>{userName}</span>
                <span className="tabular-nums text-xs bg-white/20 px-1.5 py-0.5 rounded">
                  {bookingsCount}
                </span>
              </button>
              <button
                type="button"
                onClick={onSignOut}
                className="inline-flex items-center gap-1.5 px-3.5 py-2.5 rounded-lg border border-slate-200 bg-white hover:border-rose-200 hover:bg-rose-50 hover:text-rose-700 text-slate-700 text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1496D4]"
              >
                <LogOut className="w-4 h-4" />
                <span>Log Out</span>
              </button>
            </div>
          ) : (
            <button
              type="button"
              onClick={onOpenAuth}
              className="hidden md:inline-flex items-center justify-center px-5 py-2.5 rounded-lg bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1496D4]"
            >
              Sign In
            </button>
          )}

          <button
            type="button"
            aria-label={mobileOpen ? 'Close navigation menu' : 'Open navigation menu'}
            aria-expanded={mobileOpen}
            onClick={() => setMobileOpen((prev) => !prev)}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg text-slate-700 hover:bg-slate-100 transition-colors focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4]"
          >
            {mobileOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileOpen && (
        <div className="md:hidden border-t border-slate-100 bg-white px-4 py-4 space-y-2">
          {NAV_LINKS.map((item) => (
            <a
              key={item.href}
              href={item.href}
              onClick={() => setMobileOpen(false)}
              className="block px-3 py-3 rounded-lg text-base font-medium text-slate-700 hover:bg-slate-50 hover:text-slate-950"
            >
              {item.label}
            </a>
          ))}
          <div className="pt-2">
            {userName ? (
              <div className="space-y-2">
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onOpenBookings();
                  }}
                  className="w-full py-3 px-4 rounded-lg bg-[#1496D4] text-white font-semibold text-sm"
                >
                  {userName} · Trips ({bookingsCount})
                </button>
                <button
                  type="button"
                  onClick={() => {
                    setMobileOpen(false);
                    onSignOut();
                  }}
                  className="w-full py-3 px-4 rounded-lg border border-slate-200 text-slate-700 hover:bg-rose-50 hover:text-rose-700 font-semibold text-sm inline-flex items-center justify-center gap-2"
                >
                  <LogOut className="w-4 h-4" />
                  <span>Log Out</span>
                </button>
              </div>
            ) : (
              <button
                type="button"
                onClick={() => {
                  setMobileOpen(false);
                  onOpenAuth();
                }}
                className="w-full py-3 px-4 rounded-lg bg-[#1496D4] text-white font-semibold text-sm"
              >
                Sign In
              </button>
            )}
          </div>
        </div>
      )}
    </header>
  );
}
