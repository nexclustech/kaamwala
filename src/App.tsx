import { useEffect, useMemo, useState } from 'react';
import { ArrowUpDown, Scale, X } from 'lucide-react';
import { BookingModal } from './components/BookingModal';
import { CompareModal } from './components/CompareModal';
import { ContactModal } from './components/ContactModal';
import { Footer } from './components/Footer';
import { AppView, Header } from './components/Header';
import { HeroSection } from './components/HeroSection';
import { HowItWorksSection } from './components/HowItWorksSection';
import { MyBookingsView } from './components/MyBookingsView';
import { ProviderCard } from './components/ProviderCard';
import { ProviderDetailModal } from './components/ProviderDetailModal';
import {
  INITIAL_BOOKINGS,
  INITIAL_PROVIDERS,
  SERVICE_CATEGORIES,
} from './data/providers';
import {
  Booking,
  ChatMessage,
  Provider,
  Review,
  ServiceCategory,
  ServiceTask,
} from './types';

type SortOption = 'rating' | 'price-asc' | 'jobs';

const STORAGE_KEYS = {
  providers: 'kaamwala_providers_khi_v1',
  bookings: 'kaamwala_bookings_khi_v1',
  chats: 'kaamwala_chats_khi_v1',
};

function loadFromStorage<T>(key: string, fallback: T): T {
  try {
    const raw = localStorage.getItem(key);
    if (!raw) return fallback;
    return JSON.parse(raw) as T;
  } catch {
    return fallback;
  }
}

export default function App() {
  const [providers, setProviders] = useState<Provider[]>(() =>
    loadFromStorage(STORAGE_KEYS.providers, INITIAL_PROVIDERS)
  );
  const [bookings, setBookings] = useState<Booking[]>(() =>
    loadFromStorage(STORAGE_KEYS.bookings, INITIAL_BOOKINGS)
  );
  const [chatThreads, setChatThreads] = useState<Record<string, ChatMessage[]>>(() =>
    loadFromStorage(STORAGE_KEYS.chats, {})
  );

  const [activeView, setActiveView] = useState<AppView>('explore');
  const [selectedCategory, setSelectedCategory] = useState<ServiceCategory>('All');
  const [selectedArea, setSelectedArea] = useState<string>('All Areas');
  const [onlyToday, setOnlyToday] = useState<boolean>(false);
  const [searchQuery, setSearchQuery] = useState<string>('');
  const [sortBy, setSortBy] = useState<SortOption>('rating');

  // Compare selection
  const [compareIds, setCompareIds] = useState<string[]>([]);
  const [compareOpen, setCompareOpen] = useState<boolean>(false);

  // Active modals
  const [detailProviderId, setDetailProviderId] = useState<string | null>(null);
  const [bookingContext, setBookingContext] = useState<{
    provider: Provider;
    task?: ServiceTask;
  } | null>(null);
  const [contactProviderId, setContactProviderId] = useState<string | null>(null);

  // Persist changes
  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.providers, JSON.stringify(providers));
    } catch {
      // ignore quota errors
    }
  }, [providers]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.bookings, JSON.stringify(bookings));
    } catch {
      // ignore quota errors
    }
  }, [bookings]);

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEYS.chats, JSON.stringify(chatThreads));
    } catch {
      // ignore quota errors
    }
  }, [chatThreads]);

  // Close top modal on Escape
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (e.key !== 'Escape') return;
      if (bookingContext) setBookingContext(null);
      else if (contactProviderId) setContactProviderId(null);
      else if (compareOpen) setCompareOpen(false);
      else if (detailProviderId) setDetailProviderId(null);
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [bookingContext, contactProviderId, compareOpen, detailProviderId]);

  const areas = useMemo(() => {
    const unique = Array.from(new Set(providers.map((p) => p.area))).sort();
    return ['All Areas', ...unique];
  }, [providers]);

  const filteredProviders = useMemo(() => {
    const query = searchQuery.trim().toLowerCase();
    const list = providers.filter((p) => {
      if (selectedCategory !== 'All' && p.category !== selectedCategory) return false;
      if (selectedArea !== 'All Areas' && p.area !== selectedArea) return false;
      if (onlyToday && !p.availability.includes('Today')) return false;
      if (query) {
        const haystack = [
          p.name,
          p.businessName,
          p.category,
          p.area,
          p.city,
          p.bio,
          ...p.rateCard.map((t) => t.title),
        ]
          .join(' ')
          .toLowerCase();
        if (!haystack.includes(query)) return false;
      }
      return true;
    });

    return [...list].sort((a, b) => {
      if (sortBy === 'price-asc') return a.startingPrice - b.startingPrice;
      if (sortBy === 'jobs') return b.jobsCompleted - a.jobsCompleted;
      return b.rating - a.rating || b.reviewCount - a.reviewCount;
    });
  }, [providers, selectedCategory, selectedArea, onlyToday, searchQuery, sortBy]);

  const compareProviders = useMemo(
    () => providers.filter((p) => compareIds.includes(p.id)),
    [providers, compareIds]
  );

  const detailProvider = useMemo(
    () => providers.find((p) => p.id === detailProviderId) ?? null,
    [providers, detailProviderId]
  );

  const contactProvider = useMemo(
    () => providers.find((p) => p.id === contactProviderId) ?? null,
    [providers, contactProviderId]
  );

  const upcomingCount = useMemo(
    () => bookings.filter((b) => b.status === 'Upcoming').length,
    [bookings]
  );

  const scrollToSection = (sectionId?: string) => {
    if (!sectionId) return;
    requestAnimationFrame(() => {
      if (sectionId === 'top') {
        window.scrollTo({ top: 0, behavior: 'smooth' });
        return;
      }
      document.getElementById(sectionId)?.scrollIntoView({ behavior: 'smooth' });
    });
  };

  const handleNavigate = (view: AppView, sectionId?: string) => {
    setActiveView(view);
    if (view === 'explore') {
      scrollToSection(sectionId);
    } else {
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const handleBookPrimary = () => {
    if (activeView !== 'explore') {
      setActiveView('explore');
    }
    scrollToSection('services-directory');
  };

  const handleQuickCategory = (category: ServiceCategory) => {
    setSelectedCategory(category);
    setActiveView('explore');
    scrollToSection('services-directory');
  };

  const handleToggleCompare = (providerId: string) => {
    setCompareIds((prev) => {
      if (prev.includes(providerId)) {
        return prev.filter((id) => id !== providerId);
      }
      if (prev.length >= 3) return prev;
      return [...prev, providerId];
    });
  };

  const handleConfirmBooking = (newBooking: Booking) => {
    setBookings((prev) => [newBooking, ...prev]);
    setProviders((prev) =>
      prev.map((p) =>
        p.id === newBooking.providerId
          ? { ...p, jobsCompleted: p.jobsCompleted + 1 }
          : p
      )
    );
  };

  const handleReschedule = (bookingId: string, newDate: string, newSlot: string) => {
    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId ? { ...b, date: newDate, timeSlot: newSlot } : b
      )
    );
  };

  const handleCancelBooking = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Cancelled' } : b))
    );
  };

  const handleMarkCompleted = (bookingId: string) => {
    setBookings((prev) =>
      prev.map((b) => (b.id === bookingId ? { ...b, status: 'Completed' } : b))
    );
  };

  const handleSubmitReview = (bookingId: string, rating: number, comment: string) => {
    const todayLabel = new Date().toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });

    const targetBooking = bookings.find((b) => b.id === bookingId);
    if (!targetBooking) return;

    setBookings((prev) =>
      prev.map((b) =>
        b.id === bookingId
          ? {
              ...b,
              userReview: {
                rating,
                comment,
                submittedAt: todayLabel,
              },
            }
          : b
      )
    );

    const newReview: Review = {
      id: `rev-${Date.now()}`,
      customerName: targetBooking.customerName,
      area: targetBooking.providerArea,
      rating,
      date: todayLabel,
      serviceTitle: targetBooking.taskTitle,
      comment,
    };

    setProviders((prev) =>
      prev.map((p) => {
        if (p.id !== targetBooking.providerId) return p;
        const totalScore = p.rating * p.reviewCount + rating;
        const nextCount = p.reviewCount + 1;
        const nextRating = Number((totalScore / nextCount).toFixed(1));
        return {
          ...p,
          rating: nextRating,
          reviewCount: nextCount,
          reviews: [newReview, ...p.reviews],
        };
      })
    );
  };

  const handleSendMessage = (providerId: string, text: string) => {
    const timeLabel = new Date().toLocaleTimeString('en-PK', {
      hour: '2-digit',
      minute: '2-digit',
    });
    const userMsg: ChatMessage = {
      id: `msg-${Date.now()}`,
      sender: 'user',
      text,
      timestamp: timeLabel,
    };

    setChatThreads((prev) => ({
      ...prev,
      [providerId]: [...(prev[providerId] ?? []), userMsg],
    }));

    const pro = providers.find((p) => p.id === providerId);
    if (pro) {
      setTimeout(() => {
        const replyTime = new Date().toLocaleTimeString('en-PK', {
          hour: '2-digit',
          minute: '2-digit',
        });
        const replyMsg: ChatMessage = {
          id: `msg-reply-${Date.now()}`,
          sender: 'provider',
          text: `Assalam-o-Alaikum! Thanks for reaching out to ${pro.businessName}. I cover ${pro.area} and nearby Karachi blocks, and carry standard spares. Feel free to book a preferred slot or share any extra details here.`,
          timestamp: replyTime,
        };
        setChatThreads((prev) => ({
          ...prev,
          [providerId]: [...(prev[providerId] ?? []), replyMsg],
        }));
      }, 650);
    }
  };

  const clearAllFilters = () => {
    setSelectedCategory('All');
    setSelectedArea('All Areas');
    setOnlyToday(false);
    setSearchQuery('');
  };

  return (
    <div className="min-h-screen flex flex-col bg-[#F8FAFC] text-[#0F172A]">
      <Header
        activeView={activeView}
        upcomingCount={upcomingCount}
        onNavigate={handleNavigate}
        onBookPrimary={handleBookPrimary}
      />

      <main className="flex-1">
        {activeView === 'bookings' ? (
          <MyBookingsView
            bookings={bookings}
            onBackToExplore={() => handleNavigate('explore', 'services-directory')}
            onReschedule={handleReschedule}
            onCancelBooking={handleCancelBooking}
            onMarkCompleted={handleMarkCompleted}
            onSubmitReview={handleSubmitReview}
            onContactProvider={(providerId) => setContactProviderId(providerId)}
          />
        ) : (
          <>
            <HeroSection
              searchQuery={searchQuery}
              selectedArea={selectedArea}
              areas={areas}
              onSearchChange={setSearchQuery}
              onAreaChange={setSelectedArea}
              onQuickCategory={handleQuickCategory}
              onSearchSubmit={() => scrollToSection('services-directory')}
            />

            {/* Main Services & Professionals Directory */}
            <section
              id="services-directory"
              className="max-w-7xl mx-auto px-6 lg:px-8 py-14"
            >
              <div className="flex flex-col lg:flex-row lg:items-end justify-between gap-6 pb-6 border-b border-slate-200">
                <div>
                  <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
                    Trusted Local Professionals
                  </h2>
                  <p className="mt-1.5 text-sm sm:text-base text-slate-600">
                    Compare upfront rate cards, verified credentials, and customer ratings
                    across trades.
                  </p>
                </div>

                {/* Compare Status Bar + Sort Controls */}
                <div className="flex flex-wrap items-center gap-3">
                  {compareIds.length > 0 && (
                    <div className="inline-flex items-center gap-2 px-3 py-1.5 bg-white border border-[#1D4ED8] rounded-lg">
                      <Scale className="w-4 h-4 text-[#1D4ED8]" />
                      <button
                        type="button"
                        onClick={() => setCompareOpen(true)}
                        className="text-xs font-semibold text-[#1D4ED8] hover:underline cursor-pointer tabular-nums whitespace-nowrap"
                      >
                        Compare Selected ({compareIds.length}/3)
                      </button>
                      <button
                        type="button"
                        onClick={() => setCompareIds([])}
                        aria-label="Clear comparison selection"
                        className="text-slate-400 hover:text-slate-700 cursor-pointer"
                      >
                        <X className="w-3.5 h-3.5" />
                      </button>
                    </div>
                  )}

                  <button
                    type="button"
                    onClick={() => setOnlyToday((prev) => !prev)}
                    aria-pressed={onlyToday}
                    className={`px-3.5 py-2 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer ${
                      onlyToday
                        ? 'bg-[#1D4ED8] border-[#1D4ED8] text-white'
                        : 'bg-white border-slate-200 text-slate-700 hover:border-slate-300'
                    }`}
                  >
                    Available Today
                  </button>

                  <div className="inline-flex items-center gap-2 px-3 py-2 bg-white border border-slate-200 rounded-lg">
                    <ArrowUpDown className="w-3.5 h-3.5 text-slate-400" aria-hidden="true" />
                    <select
                      value={sortBy}
                      onChange={(e) => setSortBy(e.target.value as SortOption)}
                      aria-label="Sort professionals"
                      className="text-xs font-medium text-slate-700 bg-transparent focus:outline-none cursor-pointer"
                    >
                      <option value="rating">Top Rated</option>
                      <option value="price-asc">Lowest Starting Price</option>
                      <option value="jobs">Most Jobs Completed</option>
                    </select>
                  </div>
                </div>
              </div>

              {/* Interactive Category Filter Tabs */}
              <div className="mt-6 flex items-center justify-between gap-4 flex-wrap">
                <div
                  role="tablist"
                  aria-label="Service category filters"
                  className="flex items-center gap-1.5 p-1 bg-slate-100 rounded-xl overflow-x-auto max-w-full"
                >
                  {SERVICE_CATEGORIES.map((category) => (
                    <button
                      key={category}
                      type="button"
                      role="tab"
                      aria-selected={selectedCategory === category}
                      onClick={() => setSelectedCategory(category)}
                      className={`px-3.5 py-2 text-xs font-medium rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer ${
                        selectedCategory === category
                          ? 'bg-white text-slate-900 shadow-sm font-semibold'
                          : 'text-slate-600 hover:text-slate-900'
                      }`}
                    >
                      {category}
                    </button>
                  ))}
                </div>

                <p className="text-xs text-slate-500 tabular-nums">
                  Showing {filteredProviders.length} of {providers.length} professionals
                </p>
              </div>

              {/* Provider Grid */}
              {filteredProviders.length === 0 ? (
                <div className="mt-10 p-12 bg-white border border-slate-200 rounded-xl text-center space-y-3">
                  <p className="font-display text-lg font-semibold text-slate-900">
                    No matching professionals found
                  </p>
                  <p className="text-sm text-slate-600 max-w-md mx-auto">
                    Try clearing your neighborhood filter or searching for a broader trade
                    like Electrician, Plumber, or AC Technician.
                  </p>
                  <button
                    type="button"
                    onClick={clearAllFilters}
                    className="mt-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                  >
                    Reset All Filters
                  </button>
                </div>
              ) : (
                <div className="mt-8 grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredProviders.map((provider) => (
                    <ProviderCard
                      key={provider.id}
                      provider={provider}
                      isSelectedForCompare={compareIds.includes(provider.id)}
                      compareLimitReached={compareIds.length >= 3}
                      onViewDetails={(p) => setDetailProviderId(p.id)}
                      onBookNow={(p) => setBookingContext({ provider: p })}
                      onContact={(p) => setContactProviderId(p.id)}
                      onToggleCompare={handleToggleCompare}
                    />
                  ))}
                </div>
              )}
            </section>

            <HowItWorksSection />
          </>
        )}
      </main>

      <Footer
        onSelectCategory={handleQuickCategory}
        onOpenBookings={() => handleNavigate('bookings')}
      />

      {/* Modals */}
      <ProviderDetailModal
        provider={detailProvider}
        onClose={() => setDetailProviderId(null)}
        onBookTask={(provider, task) => {
          setDetailProviderId(null);
          setBookingContext({ provider, task });
        }}
        onContact={(provider) => {
          setDetailProviderId(null);
          setContactProviderId(provider.id);
        }}
      />

      <BookingModal
        provider={bookingContext?.provider ?? null}
        initialTask={bookingContext?.task ?? null}
        onClose={() => setBookingContext(null)}
        onConfirmBooking={handleConfirmBooking}
        onGoToBookings={() => handleNavigate('bookings')}
      />

      <CompareModal
        isOpen={compareOpen}
        providers={compareProviders}
        onClose={() => setCompareOpen(false)}
        onRemove={(id) => setCompareIds((prev) => prev.filter((item) => item !== id))}
        onBook={(provider) => setBookingContext({ provider })}
      />

      <ContactModal
        provider={contactProvider}
        messages={contactProvider ? chatThreads[contactProvider.id] ?? [] : []}
        onClose={() => setContactProviderId(null)}
        onSendMessage={handleSendMessage}
        onBookFromContact={(provider) => setBookingContext({ provider })}
      />
    </div>
  );
}
