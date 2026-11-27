import { useState } from 'react';
import { Navbar } from './components/Navbar';
import { HeroSearch, type SearchPayload } from './components/HeroSearch';
import { PopularPlaces } from './components/PopularPlaces';
import { MemoriesSection } from './components/MemoriesSection';
import { ExploreSection } from './components/ExploreSection';
import { AdventureAndShowcase } from './components/AdventureAndShowcase';
import { BookingModal, type ConfirmedBooking } from './components/BookingModal';
import { HelicopterLoginPage } from './components/HelicopterLoginPage';
import {
  Footer,
  BookingsModal,
  ReelModal,
  InfoModal,
} from './components/FooterAndModals';
import {
  EXPLORE_DESTINATIONS,
  INITIAL_RECENT_SEARCHES,
  POPULAR_PLACES,
  type AdventureCity,
  type Destination,
  type RecentSearch,
} from './data/travelData';

export default function App() {
  const [recentSearches, setRecentSearches] = useState<RecentSearch[]>(INITIAL_RECENT_SEARCHES);
  const [searchFilterQuery, setSearchFilterQuery] = useState('');
  const [selectedDestination, setSelectedDestination] = useState<Destination | null>(null);
  const [bookings, setBookings] = useState<ConfirmedBooking[]>([]);
  const [userName, setUserName] = useState<string | null>(null);

  const [loginPageOpen, setLoginPageOpen] = useState(false);
  const [bookingsOpen, setBookingsOpen] = useState(false);
  const [reelOpen, setReelOpen] = useState(false);
  const [infoDialog, setInfoDialog] = useState<{ title: string; body: string } | null>(null);

  const scrollToExplore = () => {
    const el = document.getElementById('explore');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  const handleHeroSearch = (payload: SearchPayload) => {
    const queryCity = payload.destination.split(',')[0].trim();
    setSearchFilterQuery(queryCity);

    const newEntry: RecentSearch = {
      id: `rs-${Date.now()}`,
      mode: payload.mode,
      destination: payload.destination || 'Anywhere',
      checkIn: payload.checkIn,
      checkOut: payload.checkOut,
      guestsLabel:
        payload.mode === 'hostelry'
          ? `${payload.rooms} Room, ${payload.guests} Guests`
          : `${payload.guests} Guests`,
    };
    setRecentSearches((prev) => [newEntry, ...prev.slice(0, 3)]);
    scrollToExplore();
  };

  const handleSelectAdventureCity = (city: AdventureCity) => {
    const matched =
      [...POPULAR_PLACES, ...EXPLORE_DESTINATIONS].find((d) =>
        d.location.toLowerCase().includes(city.city.toLowerCase())
      ) ?? {
        id: city.id,
        name: `${city.city.charAt(0)}${city.city.slice(1).toLowerCase()} City Pass`,
        location: `${city.city.charAt(0)}${city.city.slice(1).toLowerCase()}, ${city.country}`,
        country: city.country,
        fallbackTheme: 'city' as const,
        pricePerPax: city.startingPrice,
        rating: 4.9,
        reviewsCount: city.experiencesCount,
        categories: ['Popular destination'],
        duration: '3 Days · Flexible Pass',
        description: city.subtitle,
        highlights: [
          `${city.experiencesCount} curated experiences`,
          'Priority landmark tickets',
          'Local culinary walking tour',
        ],
      };
    setSelectedDestination(matched);
  };

  const handleConfirmBooking = (booking: ConfirmedBooking) => {
    setBookings((prev) => [booking, ...prev]);
  };

  const handleRemoveBooking = (id: string) => {
    setBookings((prev) => prev.filter((b) => b.id !== id));
  };

  return (
    <div className="min-h-screen bg-white text-slate-900 flex flex-col">
      <Navbar
        userName={userName}
        bookingsCount={bookings.length}
        onOpenAuth={() => setLoginPageOpen(true)}
        onOpenBookings={() => setBookingsOpen(true)}
        onSignOut={() => setUserName(null)}
      />

      <main className="flex-1">
        <HeroSearch
          recentSearches={recentSearches}
          onSearch={handleHeroSearch}
        />

        <PopularPlaces onSelectDestination={setSelectedDestination} />

        <MemoriesSection onStartExplore={scrollToExplore} />

        <ExploreSection
          searchFilterQuery={searchFilterQuery}
          onClearSearchFilter={() => setSearchFilterQuery('')}
          onSelectDestination={setSelectedDestination}
        />

        <AdventureAndShowcase
          onSelectCity={handleSelectAdventureCity}
          onBookNow={() => setSelectedDestination(POPULAR_PLACES[2])}
          onOpenShowcaseReel={() => setReelOpen(true)}
        />
      </main>

      <Footer
        onOpenInfo={(title, body) => {
          if (title === 'Account' && !userName) {
            setLoginPageOpen(true);
            return;
          }
          setInfoDialog({ title, body });
        }}
      />

      {loginPageOpen && (
        <HelicopterLoginPage
          userName={userName}
          onBack={() => setLoginPageOpen(false)}
          onAuthSuccess={(name) => {
            setUserName(name);
            setLoginPageOpen(false);
          }}
          onSignOut={() => setUserName(null)}
        />
      )}

      <BookingModal
        destination={selectedDestination}
        onClose={() => setSelectedDestination(null)}
        onConfirm={handleConfirmBooking}
      />

      <BookingsModal
        open={bookingsOpen}
        userName={userName}
        bookings={bookings}
        onClose={() => setBookingsOpen(false)}
        onRemoveBooking={handleRemoveBooking}
        onSignOut={() => setUserName(null)}
      />

      <ReelModal
        open={reelOpen}
        onClose={() => setReelOpen(false)}
        onBookFeatured={() => setSelectedDestination(EXPLORE_DESTINATIONS[8])}
      />

      <InfoModal info={infoDialog} onClose={() => setInfoDialog(null)} />
    </div>
  );
}
