import { useState, useRef, useEffect } from 'react';
import {
  BedDouble,
  Plane,
  Bus,
  Car,
  MapPin,
  Calendar,
  Users,
  Search,
  ChevronRight,
  Minus,
  Plus,
  History,
} from 'lucide-react';
import {
  HERO_IMAGE,
  type BookingMode,
  type RecentSearch,
} from '../data/travelData';
import { DestinationImage } from './DestinationImage';

export interface SearchPayload {
  mode: BookingMode;
  destination: string;
  checkIn: string;
  checkOut: string;
  rooms: number;
  guests: number;
}

interface HeroSearchProps {
  recentSearches: RecentSearch[];
  onSearch: (payload: SearchPayload) => void;
}

const BOOKING_MODES: { id: BookingMode; label: string; icon: typeof BedDouble }[] = [
  { id: 'hostelry', label: 'Hostelry', icon: BedDouble },
  { id: 'flights', label: 'Flights', icon: Plane },
  { id: 'bus', label: 'Bus & Shuttle', icon: Bus },
  { id: 'cars', label: 'Cars', icon: Car },
];

const QUICK_DESTINATIONS = [
  'Bali, Indonesia',
  'Tokyo, Japan',
  'Amalfi, Italy',
  'Mindanao, Philippines',
  'Venice, Italy',
  'Osaka, Japan',
  'Agra, India',
  'Northland, New Zealand',
];

export function HeroSearch({ recentSearches, onSearch }: HeroSearchProps) {
  const [mode, setMode] = useState<BookingMode>('hostelry');
  const [destination, setDestination] = useState('Bali, Indonesia');
  const [checkIn, setCheckIn] = useState('2026-12-02');
  const [checkOut, setCheckOut] = useState('2026-12-06');
  const [rooms, setRooms] = useState(1);
  const [guests, setGuests] = useState(2);

  const [destMenuOpen, setDestMenuOpen] = useState(false);
  const [guestMenuOpen, setGuestMenuOpen] = useState(false);
  const [recentOpen, setRecentOpen] = useState(false);

  const searchBarRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleOutsideClick(e: MouseEvent) {
      if (searchBarRef.current && !searchBarRef.current.contains(e.target as Node)) {
        setDestMenuOpen(false);
        setGuestMenuOpen(false);
        setRecentOpen(false);
      }
    }
    document.addEventListener('mousedown', handleOutsideClick);
    return () => document.removeEventListener('mousedown', handleOutsideClick);
  }, []);

  const guestSummary =
    mode === 'hostelry'
      ? `${rooms} Room, ${guests} ${guests === 1 ? 'Guest' : 'Guests'}`
      : mode === 'flights'
      ? `${guests} ${guests === 1 ? 'Passenger' : 'Passengers'}, Economy`
      : mode === 'bus'
      ? `${guests} ${guests === 1 ? 'Seat' : 'Seats'}, Express`
      : `${guests} ${guests === 1 ? 'Driver' : 'Drivers'}, SUV`;

  const secondFieldLabel =
    mode === 'hostelry'
      ? 'Check-in'
      : mode === 'flights'
      ? 'Departure'
      : mode === 'bus'
      ? 'Travel Date'
      : 'Pick-up Date';

  const thirdFieldLabel =
    mode === 'hostelry'
      ? 'Check-out'
      : mode === 'flights'
      ? 'Return'
      : mode === 'bus'
      ? 'Return Date'
      : 'Drop-off Date';

  const fourthFieldLabel =
    mode === 'hostelry'
      ? 'Room & Guest'
      : mode === 'flights'
      ? 'Passengers'
      : mode === 'bus'
      ? 'Seats & Class'
      : 'Driver & Type';

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setDestMenuOpen(false);
    setGuestMenuOpen(false);
    setRecentOpen(false);
    onSearch({ mode, destination, checkIn, checkOut, rooms, guests });
  };

  const applyRecent = (item: RecentSearch) => {
    setMode(item.mode);
    setDestination(item.destination);
    setCheckIn(item.checkIn);
    setCheckOut(item.checkOut);
    setRecentOpen(false);
  };

  return (
    <section id="home" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 pt-4 pb-12">
      {/* Panoramic Tropical Hero */}
      <div className="relative rounded-[28px] overflow-hidden min-h-[380px] sm:min-h-[440px] lg:min-h-[480px] flex items-center justify-center">
        <DestinationImage
          src={HERO_IMAGE}
          alt="Panoramic tropical lagoon with palm trees and overwater bungalows"
          fallbackTheme="island"
          className="absolute inset-0 w-full h-full object-cover"
        />
        <div
          className="absolute inset-0 bg-gradient-to-b from-slate-950/35 via-slate-950/20 to-slate-950/50"
          aria-hidden="true"
        />

        <div className="relative z-10 max-w-3xl mx-auto px-6 pb-20 pt-10 text-center">
          <h1
            className="font-display font-extrabold text-white tracking-tight leading-[1.12] text-balance drop-shadow-sm"
            style={{ fontSize: 'clamp(2.25rem, 4.2vw, 3.65rem)' }}
          >
            Explore the whole world and enjoy its beauty
          </h1>
          <p className="mt-4 text-base sm:text-lg text-white/95 font-medium max-w-xl mx-auto drop-shadow-sm">
            Find and write about your experiences around the world.
          </p>
        </div>
      </div>

      {/* Overlapping Booking Search Card */}
      <div
        ref={searchBarRef}
        className="relative z-20 -mt-20 sm:-mt-24 mx-2 sm:mx-6 lg:mx-10 bg-white rounded-2xl shadow-[0_24px_60px_-15px_rgba(15,23,42,0.12)] border border-slate-100 p-5 sm:p-7"
      >
        {/* Top Row: Mode Tabs & Last Searching */}
        <div className="flex flex-wrap items-center justify-between gap-4 pb-5 border-b border-slate-100">
          <div className="flex items-center gap-1 sm:gap-2 overflow-x-auto pb-1 sm:pb-0">
            {BOOKING_MODES.map((tab) => {
              const Icon = tab.icon;
              const active = mode === tab.id;
              return (
                <button
                  key={tab.id}
                  type="button"
                  onClick={() => setMode(tab.id)}
                  className={`relative inline-flex items-center gap-2 px-3 sm:px-4 py-2 text-sm font-semibold rounded-lg transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4] ${
                    active
                      ? 'text-[#1496D4] bg-[#E6F5FC]/70'
                      : 'text-slate-600 hover:text-slate-950 hover:bg-slate-50'
                  }`}
                >
                  <Icon className="w-4 h-4" />
                  <span>{tab.label}</span>
                </button>
              );
            })}
          </div>

          <div className="relative">
            <button
              type="button"
              onClick={() => {
                setRecentOpen((prev) => !prev);
                setDestMenuOpen(false);
                setGuestMenuOpen(false);
              }}
              className="inline-flex items-center gap-1.5 text-sm font-medium text-slate-600 hover:text-[#1496D4] transition-colors whitespace-nowrap shrink-0 py-1.5 px-2 rounded-md focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-[#1496D4]"
            >
              <span>Last Searching</span>
              <ChevronRight
                className={`w-4 h-4 transition-transform duration-150 ${
                  recentOpen ? 'rotate-90' : ''
                }`}
              />
            </button>

            {recentOpen && (
              <div className="absolute right-0 mt-2 w-72 bg-white rounded-xl shadow-xl border border-slate-200 p-2 z-30">
                <div className="px-3 py-1.5 text-xs font-semibold text-slate-400">
                  Recent Searches
                </div>
                {recentSearches.map((item) => (
                  <button
                    key={item.id}
                    type="button"
                    onClick={() => applyRecent(item)}
                    className="w-full text-left px-3 py-2.5 rounded-lg hover:bg-slate-50 transition-colors flex items-start gap-2.5"
                  >
                    <History className="w-4 h-4 text-[#1496D4] mt-0.5 shrink-0" />
                    <div className="min-w-0">
                      <div className="text-sm font-semibold text-slate-900 truncate">
                        {item.destination}
                      </div>
                      <div className="text-xs text-slate-500 tabular-nums">
                        {item.checkIn} · {item.guestsLabel}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Bottom 5-Column Control Strip */}
        <form
          onSubmit={handleSubmit}
          className="pt-5 grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-12 gap-4 items-end"
        >
          {/* Destination */}
          <div className="lg:col-span-3 relative">
            <label
              htmlFor="hero-destination"
              className="block text-xs font-semibold text-slate-500 mb-1.5"
            >
              Destination
            </label>
            <div className="relative flex items-center">
              <MapPin className="w-4 h-4 text-[#1496D4] absolute left-3 pointer-events-none" />
              <input
                id="hero-destination"
                type="text"
                value={destination}
                onFocus={() => {
                  setDestMenuOpen(true);
                  setGuestMenuOpen(false);
                  setRecentOpen(false);
                }}
                onChange={(e) => setDestination(e.target.value)}
                placeholder="Where are you going?"
                className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 placeholder:text-slate-400 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4] focus:border-transparent"
              />
            </div>

            {destMenuOpen && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 p-1.5 z-30 max-h-60 overflow-y-auto">
                {QUICK_DESTINATIONS.filter((d) =>
                  d.toLowerCase().includes(destination.trim().toLowerCase()) ||
                  QUICK_DESTINATIONS.includes(destination)
                ).map((place) => (
                  <button
                    key={place}
                    type="button"
                    onClick={() => {
                      setDestination(place);
                      setDestMenuOpen(false);
                    }}
                    className="w-full text-left px-3 py-2 rounded-lg text-sm font-medium text-slate-700 hover:bg-[#E6F5FC] hover:text-[#0E7DB4] flex items-center gap-2 transition-colors"
                  >
                    <MapPin className="w-3.5 h-3.5 text-[#1496D4] shrink-0" />
                    <span className="truncate">{place}</span>
                  </button>
                ))}
              </div>
            )}
          </div>

          {/* Check-in */}
          <div className="lg:col-span-2">
            <label
              htmlFor="hero-checkin"
              className="block text-xs font-semibold text-slate-500 mb-1.5"
            >
              {secondFieldLabel}
            </label>
            <div className="relative flex items-center">
              <Calendar className="w-4 h-4 text-[#1496D4] absolute left-3 pointer-events-none" />
              <input
                id="hero-checkin"
                type="date"
                value={checkIn}
                onChange={(e) => setCheckIn(e.target.value)}
                className="w-full pl-9 pr-2 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4] focus:border-transparent"
              />
            </div>
          </div>

          {/* Check-out */}
          <div className="lg:col-span-2">
            <label
              htmlFor="hero-checkout"
              className="block text-xs font-semibold text-slate-500 mb-1.5"
            >
              {thirdFieldLabel}
            </label>
            <div className="relative flex items-center">
              <Calendar className="w-4 h-4 text-[#1496D4] absolute left-3 pointer-events-none" />
              <input
                id="hero-checkout"
                type="date"
                value={checkOut}
                min={checkIn}
                onChange={(e) => setCheckOut(e.target.value)}
                className="w-full pl-9 pr-2 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4] focus:border-transparent"
              />
            </div>
          </div>

          {/* Room & Guest */}
          <div className="lg:col-span-3 relative">
            <label className="block text-xs font-semibold text-slate-500 mb-1.5">
              {fourthFieldLabel}
            </label>
            <button
              type="button"
              onClick={() => {
                setGuestMenuOpen((prev) => !prev);
                setDestMenuOpen(false);
                setRecentOpen(false);
              }}
              className="w-full pl-9 pr-3 py-2.5 rounded-xl bg-slate-50 border border-slate-200 text-sm font-semibold text-slate-900 text-left relative flex items-center justify-between hover:bg-slate-100/70 focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
            >
              <Users className="w-4 h-4 text-[#1496D4] absolute left-3" />
              <span className="truncate tabular-nums">{guestSummary}</span>
            </button>

            {guestMenuOpen && (
              <div className="absolute left-0 right-0 mt-2 bg-white rounded-xl shadow-xl border border-slate-200 p-4 z-30 space-y-3">
                {mode === 'hostelry' && (
                  <div className="flex items-center justify-between">
                    <span className="text-sm font-semibold text-slate-800">Rooms</span>
                    <div className="flex items-center gap-2.5">
                      <button
                        type="button"
                        aria-label="Decrease rooms"
                        onClick={() => setRooms((r) => Math.max(1, r - 1))}
                        className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <span className="w-5 text-center text-sm font-bold tabular-nums">
                        {rooms}
                      </span>
                      <button
                        type="button"
                        aria-label="Increase rooms"
                        onClick={() => setRooms((r) => Math.min(8, r + 1))}
                        className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                )}

                <div className="flex items-center justify-between">
                  <span className="text-sm font-semibold text-slate-800">Guests</span>
                  <div className="flex items-center gap-2.5">
                    <button
                      type="button"
                      aria-label="Decrease guests"
                      onClick={() => setGuests((g) => Math.max(1, g - 1))}
                      className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50"
                    >
                      <Minus className="w-3.5 h-3.5" />
                    </button>
                    <span className="w-5 text-center text-sm font-bold tabular-nums">
                      {guests}
                    </span>
                    <button
                      type="button"
                      aria-label="Increase guests"
                      onClick={() => setGuests((g) => Math.min(12, g + 1))}
                      className="w-8 h-8 rounded-lg border border-slate-200 flex items-center justify-center text-slate-700 hover:bg-slate-50"
                    >
                      <Plus className="w-3.5 h-3.5" />
                    </button>
                  </div>
                </div>
              </div>
            )}
          </div>

          {/* Search CTA */}
          <div className="lg:col-span-2">
            <button
              type="submit"
              className="w-full inline-flex items-center justify-center gap-2 px-5 py-2.5 h-[42px] rounded-xl bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold shadow-sm transition-colors duration-150 whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1496D4]"
            >
              <Search className="w-4 h-4" />
              <span>Search</span>
            </button>
          </div>
        </form>
      </div>
    </section>
  );
}
