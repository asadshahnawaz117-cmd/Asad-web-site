import { useState, useEffect } from 'react';
import {
  Send,
  X,
  CheckCircle2,
  Calendar,
  MapPin,
  Trash2,
  ArrowRight,
  Compass,
} from 'lucide-react';
import type { ConfirmedBooking } from './BookingModal';
import { HERO_IMAGE, KAYAK_IMAGE, MEMORIES_IMAGE } from '../data/travelData';
import { DestinationImage } from './DestinationImage';

interface FooterProps {
  onOpenInfo: (title: string, body: string) => void;
}

const INFO_COPY: Record<string, string> = {
  'About us':
    'Asad Web Site curates flexible stays, scenic rail & flight routes, and locally guided experiences across 1,300+ destinations worldwide.',
  Features:
    'Enjoy instant itinerary sync, 48-hour flexible cancellation, verified traveler ratings, and multi-mode route search in one place.',
  News:
    'New 2026 seasonal routes just launched across East Java, Amalfi Coast, Osaka, and Northland New Zealand.',
  Plans:
    'Travelers can book pay-as-you-go trips with zero membership fees or bundle multi-stop passes with 20% seasonal savings.',
  'Why Asad Web Site':
    'Every stay and excursion on Asad Web Site is vetted by local specialists with transparent pricing per traveler and no hidden booking fees.',
  'Partner with us':
    'Boutique eco-lodges, boat charters, and certified local guides can join Asad Web Site Partner Network by reaching partners@asadwebsite.travel.',
  FAQ:
    'Most reservations include free date modifications up to 48 hours prior to departure. E-tickets arrive immediately upon confirmation.',
  Blog:
    'Read field notes from our community of photographers, divers, and culinary travelers across Asia, Europe, and the Pacific.',
  Account:
    'Sign in or create a free Asad Web Site account from the top bar to manage upcoming reservations and saved searches.',
  'Support center':
    'Our 24/7 traveler assistance team is available at support@asadwebsite.travel or +44 20 7946 0821.',
  Feedback:
    'Share ideas for new destinations or itinerary tools directly with our product team anytime.',
  'Contact us':
    'Visit our Westminster office at 30 Great Peter St, London SW1P 2BU, or write to hello@asadwebsite.travel.',
};

export function Footer({ onOpenInfo }: FooterProps) {
  const [email, setEmail] = useState('');
  const [error, setError] = useState('');
  const [subscribed, setSubscribed] = useState(false);

  const handleSubscribe = (e: React.FormEvent) => {
    e.preventDefault();
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    setError('');
    setSubscribed(true);
    setEmail('');
  };

  const renderLinks = (items: string[]) => (
    <ul className="space-y-3 text-sm text-slate-500">
      {items.map((item) => (
        <li key={item}>
          <button
            type="button"
            onClick={() => onOpenInfo(item, INFO_COPY[item] || '')}
            className="hover:text-[#1496D4] transition-colors text-left"
          >
            {item}
          </button>
        </li>
      ))}
    </ul>
  );

  return (
    <footer className="border-t border-slate-100 bg-white mt-8">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 sm:py-16">
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-10">
          {/* Brand & Address */}
          <div className="lg:col-span-3 space-y-4">
            <a
              href="#home"
              className="font-display text-2xl font-extrabold tracking-tight text-[#1496D4] inline-block"
            >
              Asad Web Site
            </a>
            <p className="text-sm text-slate-500 leading-relaxed max-w-xs">
              30 Great Peter St, Westminster, London SW1P 2BU, United Kingdom
            </p>
            <div className="flex items-center gap-3 pt-1">
              {['Facebook', 'Instagram', 'YouTube'].map((network) => (
                <button
                  key={network}
                  type="button"
                  aria-label={`Asad Web Site on ${network}`}
                  onClick={() =>
                    onOpenInfo(
                      `Asad Web Site ${network}`,
                      `Follow daily travel dispatches and seasonal destination guides on our official ${network} channel.`
                    )
                  }
                  className="w-9 h-9 rounded-lg border border-slate-200 text-xs font-bold text-slate-600 hover:border-[#1496D4] hover:text-[#1496D4] transition-colors flex items-center justify-center"
                >
                  {network.slice(0, 2).toUpperCase()}
                </button>
              ))}
            </div>
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-slate-950 mb-4">About</h3>
            {renderLinks(['About us', 'Features', 'News', 'Plans'])}
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-slate-950 mb-4">Company</h3>
            {renderLinks(['Why Asad Web Site', 'Partner with us', 'FAQ', 'Blog'])}
          </div>

          <div className="lg:col-span-2">
            <h3 className="font-display text-sm font-bold text-slate-950 mb-4">Support</h3>
            {renderLinks(['Account', 'Support center', 'Feedback', 'Contact us'])}
          </div>

          {/* Newsletter */}
          <div className="lg:col-span-3">
            <h3 className="font-display text-sm font-bold text-slate-950 mb-2">
              Newsletter
            </h3>
            <p className="text-sm text-slate-500 mb-4 leading-relaxed">
              Subscribe our newsletter and get exciting offers
            </p>
            <form onSubmit={handleSubscribe} className="space-y-2" noValidate>
              <div className="relative flex items-center">
                <input
                  type="email"
                  value={email}
                  onChange={(e) => {
                    setEmail(e.target.value);
                    if (subscribed) setSubscribed(false);
                  }}
                  placeholder="Enter your email address"
                  aria-label="Email address for newsletter"
                  className="w-full pl-4 pr-12 py-3 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
                />
                <button
                  type="submit"
                  aria-label="Subscribe to newsletter"
                  className="absolute right-1.5 w-9 h-9 rounded-lg bg-[#1496D4] hover:bg-[#0E7DB4] text-white flex items-center justify-center transition-colors"
                >
                  <Send className="w-4 h-4" />
                </button>
              </div>
              {error && (
                <p className="text-xs text-rose-600 font-medium" role="alert">
                  {error}
                </p>
              )}
              {subscribed && (
                <p className="text-xs text-emerald-600 font-medium flex items-center gap-1.5">
                  <CheckCircle2 className="w-3.5 h-3.5" />
                  Subscribed. Seasonal travel offers are on the way.
                </p>
              )}
            </form>
          </div>
        </div>

        <div className="mt-12 pt-6 border-t border-slate-100 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-400">
          <span>© 2026 Asad Web Site. All rights reserved.</span>
          <span>Crafted for flexible global journeys.</span>
        </div>
      </div>
    </footer>
  );
}

interface AuthModalProps {
  open: boolean;
  onClose: () => void;
  onSuccess: (name: string) => void;
}

export function AuthModal({ open, onClose, onSuccess }: AuthModalProps) {
  const [tab, setTab] = useState<'signup' | 'signin'>('signup');
  const [name, setName] = useState('');
  const [email, setEmail] = useState('');
  const [password, setPassword] = useState('');
  const [error, setError] = useState('');

  useEffect(() => {
    if (!open) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [open, onClose]);

  if (!open) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (tab === 'signup' && !name.trim()) {
      setError('Please enter your full name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email.trim())) {
      setError('Please enter a valid email address.');
      return;
    }
    if (password.length < 6) {
      setError('Password must be at least 6 characters.');
      return;
    }
    setError('');
    const displayName =
      tab === 'signup' ? name.trim().split(' ')[0] : email.split('@')[0];
    onSuccess(displayName);
    onClose();
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Asad Web Site Account"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between mb-5">
          <span className="font-display text-xl font-extrabold text-[#1496D4]">
            Asad Web Site
          </span>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close account modal"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="grid grid-cols-2 gap-1 p-1 bg-slate-100 rounded-xl mb-5">
          <button
            type="button"
            onClick={() => {
              setTab('signup');
              setError('');
            }}
            className={`py-2 text-sm font-semibold rounded-lg transition-colors ${
              tab === 'signup'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sign Up
          </button>
          <button
            type="button"
            onClick={() => {
              setTab('signin');
              setError('');
            }}
            className={`py-2 text-sm font-semibold rounded-lg transition-colors ${
              tab === 'signin'
                ? 'bg-white text-slate-950 shadow-xs'
                : 'text-slate-600 hover:text-slate-900'
            }`}
          >
            Sign In
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          {tab === 'signup' && (
            <div>
              <label htmlFor="auth-name" className="block text-xs font-semibold text-slate-600 mb-1.5">
                Full Name
              </label>
              <input
                id="auth-name"
                type="text"
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="Maya Lin"
                className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
              />
            </div>
          )}

          <div>
            <label htmlFor="auth-email" className="block text-xs font-semibold text-slate-600 mb-1.5">
              Email Address
            </label>
            <input
              id="auth-email"
              type="email"
              value={email}
              onChange={(e) => setEmail(e.target.value)}
              placeholder="maya@example.com"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
            />
          </div>

          <div>
            <label htmlFor="auth-pass" className="block text-xs font-semibold text-slate-600 mb-1.5">
              Password
            </label>
            <input
              id="auth-pass"
              type="password"
              value={password}
              onChange={(e) => setPassword(e.target.value)}
              placeholder="Minimum 6 characters"
              className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
            />
          </div>

          {error && (
            <p className="text-xs font-medium text-rose-600" role="alert">
              {error}
            </p>
          )}

          <button
            type="submit"
            className="w-full py-3 rounded-xl bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold transition-colors"
          >
            {tab === 'signup' ? 'Create Account' : 'Sign In'}
          </button>
        </form>
      </div>
    </div>
  );
}

interface BookingsModalProps {
  open: boolean;
  userName: string | null;
  bookings: ConfirmedBooking[];
  onClose: () => void;
  onRemoveBooking: (id: string) => void;
  onSignOut: () => void;
}

export function BookingsModal({
  open,
  userName,
  bookings,
  onClose,
  onRemoveBooking,
  onSignOut,
}: BookingsModalProps) {
  if (!open) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-label="Your Asad Web Site Bookings"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-lg w-full p-6 shadow-2xl border border-slate-200 max-h-[85vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between pb-4 border-b border-slate-100">
          <div>
            <h2 className="font-display text-xl font-bold text-slate-950">
              {userName ? `${userName}'s Trips` : 'Your Trips'}
            </h2>
            <p className="text-xs text-slate-500">
              Manage your upcoming departures and reservations
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close trips modal"
            className="w-9 h-9 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="py-4 space-y-3">
          {bookings.length === 0 ? (
            <div className="py-10 text-center space-y-2">
              <Compass className="w-8 h-8 text-[#1496D4] mx-auto" />
              <p className="text-sm font-semibold text-slate-800">
                No trips booked yet
              </p>
              <p className="text-xs text-slate-500">
                Select any destination card to reserve your next getaway.
              </p>
            </div>
          ) : (
            bookings.map((item) => (
              <div
                key={item.id}
                className="p-4 rounded-xl border border-slate-200 bg-slate-50 flex items-start justify-between gap-4"
              >
                <div className="space-y-1">
                  <div className="text-xs font-bold text-[#1496D4] tabular-nums">
                    {item.id}
                  </div>
                  <div className="font-display text-base font-bold text-slate-950">
                    {item.destinationName}
                  </div>
                  <div className="flex flex-wrap items-center gap-3 text-xs text-slate-500 tabular-nums">
                    <span className="inline-flex items-center gap-1">
                      <MapPin className="w-3.5 h-3.5" />
                      {item.location}
                    </span>
                    <span className="inline-flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5" />
                      {item.checkIn}
                    </span>
                    <span>{item.guests} Pax</span>
                  </div>
                </div>
                <div className="text-right space-y-2 shrink-0">
                  <div className="font-display text-base font-extrabold text-slate-950 tabular-nums">
                    ${item.totalPrice}
                  </div>
                  <button
                    type="button"
                    onClick={() => onRemoveBooking(item.id)}
                    aria-label={`Cancel booking ${item.destinationName}`}
                    className="inline-flex items-center gap-1 text-xs font-medium text-rose-600 hover:text-rose-700"
                  >
                    <Trash2 className="w-3.5 h-3.5" />
                    Cancel
                  </button>
                </div>
              </div>
            ))
          )}
        </div>

        <div className="pt-4 border-t border-slate-100 flex items-center justify-between">
          {userName ? (
            <button
              type="button"
              onClick={() => {
                onSignOut();
                onClose();
              }}
              className="px-4 py-2 rounded-xl border border-rose-200 bg-rose-50 text-xs font-semibold text-rose-700 hover:bg-rose-100 transition-colors"
            >
              Log Out
            </button>
          ) : (
            <span />
          )}
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-slate-900 text-white text-sm font-semibold hover:bg-slate-800"
          >
            Close
          </button>
        </div>
      </div>
    </div>
  );
}

interface ReelModalProps {
  open: boolean;
  onClose: () => void;
  onBookFeatured: () => void;
}

const REEL_SLIDES = [
  {
    title: 'Coral Kayak Bay, Palawan',
    caption: 'Paddle across glassy turquoise lagoons at first light.',
    image: KAYAK_IMAGE,
  },
  {
    title: 'Mount Bromo Sunrise Ridge',
    caption: 'Guided dawn treks high above East Java’s volcanic caldera.',
    image: MEMORIES_IMAGE,
  },
  {
    title: 'South Pacific Overwater Suites',
    caption: 'Private lagoon boardwalks and sunset catamaran sails.',
    image: HERO_IMAGE,
  },
];

export function ReelModal({ open, onClose, onBookFeatured }: ReelModalProps) {
  const [slide, setSlide] = useState(0);

  useEffect(() => {
    if (!open) return;
    const timer = window.setInterval(() => {
      setSlide((s) => (s + 1) % REEL_SLIDES.length);
    }, 4500);
    return () => window.clearInterval(timer);
  }, [open]);

  if (!open) return null;

  const current = REEL_SLIDES[slide];

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/75 backdrop-blur-sm"
      role="dialog"
      aria-modal="true"
      aria-label="Asad Web Site Travel Reel"
      onClick={onClose}
    >
      <div
        className="bg-slate-950 rounded-2xl max-w-3xl w-full overflow-hidden shadow-2xl border border-slate-800"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="relative aspect-[16/9]">
          <DestinationImage
            src={current.image}
            alt={current.title}
            fallbackTheme="island"
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/90 via-slate-950/20 to-transparent" />

          <button
            type="button"
            onClick={onClose}
            aria-label="Close reel"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/20 hover:bg-white/30 text-white flex items-center justify-center backdrop-blur-xs"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-5 left-6 right-6 flex flex-wrap items-end justify-between gap-4">
            <div className="text-white">
              <div className="text-xs font-semibold text-sky-300 tabular-nums">
                Chapter 0{slide + 1} / 0{REEL_SLIDES.length}
              </div>
              <h3 className="font-display text-2xl font-bold mt-1">{current.title}</h3>
              <p className="text-sm text-white/85 mt-1">{current.caption}</p>
            </div>

            <div className="flex items-center gap-3">
              <div className="flex items-center gap-1.5">
                {REEL_SLIDES.map((s, idx) => (
                  <button
                    key={s.title}
                    type="button"
                    aria-label={`View slide ${idx + 1}`}
                    onClick={() => setSlide(idx)}
                    className={`h-2 rounded-full transition-all ${
                      idx === slide ? 'w-6 bg-white' : 'w-2 bg-white/45'
                    }`}
                  />
                ))}
              </div>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onBookFeatured();
                }}
                className="inline-flex items-center gap-1.5 px-4 py-2 rounded-xl bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-xs font-semibold transition-colors whitespace-nowrap"
              >
                <span>Book Trip</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}

interface InfoModalProps {
  info: { title: string; body: string } | null;
  onClose: () => void;
}

export function InfoModal({ info, onClose }: InfoModalProps) {
  if (!info) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-md w-full p-6 shadow-2xl border border-slate-200 space-y-4"
        onClick={(e) => e.stopPropagation()}
      >
        <div className="flex items-center justify-between">
          <h3 className="font-display text-lg font-bold text-slate-950">{info.title}</h3>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close dialog"
            className="w-8 h-8 rounded-lg hover:bg-slate-100 flex items-center justify-center text-slate-500"
          >
            <X className="w-4 h-4" />
          </button>
        </div>
        <p className="text-sm text-slate-600 leading-relaxed">{info.body}</p>
        <div className="text-right">
          <button
            type="button"
            onClick={onClose}
            className="px-5 py-2 rounded-xl bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold"
          >
            Got it
          </button>
        </div>
      </div>
    </div>
  );
}
