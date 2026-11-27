import { useState, useEffect } from 'react';
import { X, MapPin, Star, Calendar, Users, CheckCircle2, Minus, Plus } from 'lucide-react';
import type { Destination } from '../data/travelData';
import { DestinationImage } from './DestinationImage';

export interface ConfirmedBooking {
  id: string;
  destinationName: string;
  location: string;
  checkIn: string;
  guests: number;
  totalPrice: number;
  createdAt: string;
}

interface BookingModalProps {
  destination: Destination | null;
  onClose: () => void;
  onConfirm: (booking: ConfirmedBooking) => void;
}

export function BookingModal({ destination, onClose, onConfirm }: BookingModalProps) {
  const [checkIn, setCheckIn] = useState('2026-12-02');
  const [guests, setGuests] = useState(2);
  const [travelerName, setTravelerName] = useState('');
  const [travelerEmail, setTravelerEmail] = useState('');
  const [error, setError] = useState('');
  const [confirmed, setConfirmed] = useState<ConfirmedBooking | null>(null);

  useEffect(() => {
    setConfirmed(null);
    setError('');
    setGuests(2);
  }, [destination]);

  useEffect(() => {
    if (!destination) return;
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [destination, onClose]);

  if (!destination) return null;

  const discountedRate = destination.discountPercent
    ? Math.round(destination.pricePerPax * (1 - destination.discountPercent / 100))
    : destination.pricePerPax;
  const total = discountedRate * guests;

  const handleBook = (e: React.FormEvent) => {
    e.preventDefault();
    if (!travelerName.trim()) {
      setError('Please enter the lead traveler name.');
      return;
    }
    if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(travelerEmail.trim())) {
      setError('Please enter a valid email address for your e-ticket.');
      return;
    }
    setError('');
    const newBooking: ConfirmedBooking = {
      id: `TRP-${Math.floor(100000 + Math.random() * 900000)}`,
      destinationName: destination.name,
      location: destination.location,
      checkIn,
      guests,
      totalPrice: total,
      createdAt: new Date().toLocaleDateString(),
    };
    onConfirm(newBooking);
    setConfirmed(newBooking);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center p-4 bg-slate-950/55 backdrop-blur-xs"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
      onClick={onClose}
    >
      <div
        className="bg-white rounded-2xl max-w-2xl w-full overflow-hidden shadow-2xl border border-slate-200 max-h-[92vh] overflow-y-auto"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header visual */}
        <div className="relative h-52 sm:h-60 w-full">
          <DestinationImage
            src={destination.image}
            alt={destination.name}
            fallbackTheme={destination.fallbackTheme}
            className="w-full h-full object-cover"
          />
          <div className="absolute inset-0 bg-gradient-to-t from-slate-950/75 via-slate-950/20 to-transparent" />
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking modal"
            className="absolute top-4 right-4 w-10 h-10 rounded-full bg-white/90 hover:bg-white text-slate-900 flex items-center justify-center shadow-md transition-colors"
          >
            <X className="w-5 h-5" />
          </button>

          <div className="absolute bottom-4 left-5 right-5 flex items-end justify-between gap-4 text-white">
            <div>
              <h2 id="booking-modal-title" className="font-display text-2xl font-bold">
                {destination.name}
              </h2>
              <div className="mt-1 flex items-center gap-3 text-sm text-white/90">
                <span className="inline-flex items-center gap-1">
                  <MapPin className="w-3.5 h-3.5" />
                  {destination.location}
                </span>
                <span aria-hidden="true">·</span>
                <span>{destination.duration}</span>
              </div>
            </div>
            <div className="flex items-center gap-1 bg-white/95 text-slate-900 px-2.5 py-1 rounded-md text-xs font-bold tabular-nums shrink-0">
              <Star className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
              <span>{destination.rating.toFixed(1)}</span>
            </div>
          </div>
        </div>

        {/* Body */}
        <div className="p-6">
          {confirmed ? (
            <div className="py-6 text-center space-y-4">
              <div className="w-14 h-14 rounded-full bg-emerald-50 text-emerald-600 flex items-center justify-center mx-auto">
                <CheckCircle2 className="w-8 h-8" />
              </div>
              <div>
                <h3 className="font-display text-xl font-bold text-slate-900">
                  Trip Reserved
                </h3>
                <p className="mt-1 text-sm text-slate-600">
                  Confirmation code <span className="font-semibold text-slate-900 tabular-nums">{confirmed.id}</span> has been added to your Asad Web Site itinerary.
                </p>
              </div>
              <div className="bg-slate-50 border border-slate-200 rounded-xl p-4 text-left max-w-md mx-auto space-y-2 text-sm">
                <div className="flex justify-between">
                  <span className="text-slate-500">Destination</span>
                  <span className="font-semibold text-slate-900">{confirmed.destinationName}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Departure Date</span>
                  <span className="font-semibold text-slate-900 tabular-nums">{confirmed.checkIn}</span>
                </div>
                <div className="flex justify-between">
                  <span className="text-slate-500">Travelers</span>
                  <span className="font-semibold text-slate-900 tabular-nums">{confirmed.guests} Pax</span>
                </div>
                <div className="flex justify-between pt-2 border-t border-slate-200">
                  <span className="font-semibold text-slate-900">Total Paid</span>
                  <span className="font-bold text-[#1496D4] tabular-nums">${confirmed.totalPrice}</span>
                </div>
              </div>
              <button
                type="button"
                onClick={onClose}
                className="px-6 py-2.5 rounded-xl bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold transition-colors"
              >
                Done
              </button>
            </div>
          ) : (
            <form onSubmit={handleBook} className="space-y-5">
              <div>
                <p className="text-sm text-slate-600 leading-relaxed">
                  {destination.description}
                </p>
                <div className="mt-3 flex flex-wrap gap-x-4 gap-y-1.5 text-xs font-medium text-slate-700">
                  {destination.highlights.map((item) => (
                    <span key={item} className="inline-flex items-center gap-1.5">
                      <CheckCircle2 className="w-3.5 h-3.5 text-[#1496D4]" />
                      {item}
                    </span>
                  ))}
                </div>
              </div>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-2 border-t border-slate-100">
                <div>
                  <label
                    htmlFor="modal-checkin"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Preferred Departure Date
                  </label>
                  <div className="relative flex items-center">
                    <Calendar className="w-4 h-4 text-[#1496D4] absolute left-3 pointer-events-none" />
                    <input
                      id="modal-checkin"
                      type="date"
                      value={checkIn}
                      onChange={(e) => setCheckIn(e.target.value)}
                      className="w-full pl-9 pr-3 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm font-semibold text-slate-900 tabular-nums focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
                    />
                  </div>
                </div>

                <div>
                  <span className="block text-xs font-semibold text-slate-600 mb-1.5">
                    Number of Travelers
                  </span>
                  <div className="flex items-center justify-between px-3 py-1.5 rounded-xl border border-slate-200 bg-slate-50">
                    <span className="inline-flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <Users className="w-4 h-4 text-[#1496D4]" />
                      <span className="tabular-nums">{guests} Pax</span>
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        type="button"
                        aria-label="Decrease travelers"
                        onClick={() => setGuests((g) => Math.max(1, g - 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100"
                      >
                        <Minus className="w-3.5 h-3.5" />
                      </button>
                      <button
                        type="button"
                        aria-label="Increase travelers"
                        onClick={() => setGuests((g) => Math.min(10, g + 1))}
                        className="w-8 h-8 rounded-lg bg-white border border-slate-200 flex items-center justify-center hover:bg-slate-100"
                      >
                        <Plus className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  </div>
                </div>

                <div>
                  <label
                    htmlFor="modal-name"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    Lead Traveler Name
                  </label>
                  <input
                    id="modal-name"
                    type="text"
                    value={travelerName}
                    onChange={(e) => setTravelerName(e.target.value)}
                    placeholder="Alex Rivera"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
                  />
                </div>

                <div>
                  <label
                    htmlFor="modal-email"
                    className="block text-xs font-semibold text-slate-600 mb-1.5"
                  >
                    E-Ticket Email
                  </label>
                  <input
                    id="modal-email"
                    type="email"
                    value={travelerEmail}
                    onChange={(e) => setTravelerEmail(e.target.value)}
                    placeholder="alex@example.com"
                    className="w-full px-3.5 py-2.5 rounded-xl border border-slate-200 bg-slate-50 text-sm text-slate-900 focus:bg-white focus:outline-none focus:ring-2 focus:ring-[#1496D4]"
                  />
                </div>
              </div>

              {error && (
                <p className="text-xs font-medium text-rose-600" role="alert">
                  {error}
                </p>
              )}

              <div className="flex flex-wrap items-center justify-between gap-4 pt-4 border-t border-slate-100">
                <div>
                  <div className="flex items-baseline gap-2">
                    <span className="font-display text-2xl font-extrabold text-slate-900 tabular-nums">
                      ${total}
                    </span>
                    {destination.discountPercent && (
                      <span className="text-sm text-slate-400 line-through tabular-nums">
                        ${destination.pricePerPax * guests}
                      </span>
                    )}
                  </div>
                  <div className="text-xs text-slate-500 tabular-nums">
                    ${discountedRate}/Pax · Free cancellation up to 48h
                  </div>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 rounded-xl bg-[#1496D4] hover:bg-[#0E7DB4] text-white text-sm font-semibold transition-colors whitespace-nowrap shrink-0 focus-visible:outline-none focus-visible:ring-2 focus-visible:ring-offset-2 focus-visible:ring-[#1496D4]"
                >
                  Confirm Booking
                </button>
              </div>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
