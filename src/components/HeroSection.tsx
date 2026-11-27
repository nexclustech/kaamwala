import { Search, ShieldCheck } from 'lucide-react';
import { HERO_IMAGE_URL } from '../data/providers';
import { ServiceCategory } from '../types';
import { ServiceImage } from './ServiceImage';

interface HeroSectionProps {
  searchQuery: string;
  selectedArea: string;
  areas: string[];
  onSearchChange: (value: string) => void;
  onAreaChange: (area: string) => void;
  onQuickCategory: (category: ServiceCategory) => void;
  onSearchSubmit: () => void;
}

export function HeroSection({
  searchQuery,
  selectedArea,
  areas,
  onSearchChange,
  onAreaChange,
  onQuickCategory,
  onSearchSubmit,
}: HeroSectionProps) {
  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    onSearchSubmit();
  };

  return (
    <section id="top" className="bg-white border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12 lg:py-16">
        {/* 2-Column Split Hero */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-10 lg:gap-12 items-stretch">
          {/* Left Column: Value Proposition + Search */}
          <div className="lg:col-span-7 flex flex-col justify-between py-2">
            <div>
              <p className="text-sm font-medium text-[#1D4ED8] mb-3">
                KaamWala Karachi · Aapka Kaam, Hamari Zimmedari!
              </p>
              <h1
                className="font-display font-bold tracking-tight text-slate-900 leading-[1.08] max-w-2xl"
                style={{
                  fontSize: 'clamp(2.25rem, 4vw, 3.75rem)',
                  textWrap: 'balance',
                }}
              >
                Har Kaam Ka Asaan Hal.
              </h1>
              <p className="mt-5 text-base sm:text-lg text-slate-600 leading-relaxed max-w-[62ch]">
                Find CNIC-verified electricians, plumbers, AC technicians, painters,
                carpenters, and deep cleaners across Karachi. Compare transparent rate
                cards, pick a time slot that suits you, and manage every booking in one
                place.
              </p>
            </div>

            {/* Integrated Search & Area Bar */}
            <div className="mt-8">
              <form
                onSubmit={handleSubmit}
                className="flex flex-col sm:flex-row items-stretch sm:items-center gap-3 p-2 bg-[#F8FAFC] border border-slate-200 rounded-xl"
              >
                <div className="flex-1 flex items-center gap-2.5 px-3 min-h-[44px]">
                  <Search className="w-4 h-4 text-slate-400 shrink-0" aria-hidden="true" />
                  <input
                    type="text"
                    value={searchQuery}
                    onChange={(e) => onSearchChange(e.target.value)}
                    placeholder="Search electrician, AC gas refill, tap leak..."
                    aria-label="Search services or professionals"
                    className="w-full bg-transparent text-sm text-slate-900 placeholder:text-slate-400 focus:outline-none"
                  />
                </div>

                <div className="hidden sm:block w-px h-7 bg-slate-200" aria-hidden="true" />

                <div className="sm:w-44 px-3 min-h-[44px] flex items-center">
                  <select
                    value={selectedArea}
                    onChange={(e) => onAreaChange(e.target.value)}
                    aria-label="Filter by neighborhood"
                    className="w-full bg-transparent text-sm font-medium text-slate-700 focus:outline-none cursor-pointer"
                  >
                    {areas.map((area) => (
                      <option key={area} value={area}>
                        {area === 'All Areas' ? 'All Karachi Areas' : area}
                      </option>
                    ))}
                  </select>
                </div>

                <button
                  type="submit"
                  className="px-6 py-3 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
                >
                  Find Professionals
                </button>
              </form>

              {/* Quick Trade Shortcuts (Clean unboxed text links with separators) */}
              <div className="mt-4 flex flex-wrap items-center gap-x-3 gap-y-2 text-xs text-slate-500">
                <span className="font-medium text-slate-700">Popular trades:</span>
                {(['Electrician', 'Plumber', 'AC Technician', 'Carpenter', 'Painter', 'Cleaner'] as const).map(
                  (trade, idx) => (
                    <span key={trade} className="inline-flex items-center gap-3">
                      <button
                        type="button"
                        onClick={() => onQuickCategory(trade)}
                        className="hover:text-[#1D4ED8] hover:underline underline-offset-4 transition-colors cursor-pointer whitespace-nowrap"
                      >
                        {trade}
                      </button>
                      {idx < 5 && (
                        <span aria-hidden="true" className="text-slate-300">
                          ·
                        </span>
                      )}
                    </span>
                  )
                )}
              </div>

              <div className="mt-5 flex items-center gap-2 text-xs text-slate-500">
                <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0" aria-hidden="true" />
                <span>
                  Serving DHA, Clifton, Gulshan, PECHS &amp; more · Upfront rate cards · Pay after service
                </span>
              </div>
            </div>
          </div>

          {/* Right Column: Editorial Craftsman Visual */}
          <div className="lg:col-span-5">
            <div className="h-full min-h-[260px] lg:min-h-[380px] rounded-xl overflow-hidden border border-slate-200 bg-slate-100">
              <ServiceImage
                src={HERO_IMAGE_URL}
                alt="KaamWala verified home technician inspecting smart home fixtures"
                label="Verified Home Services"
                className="w-full h-full object-cover"
              />
            </div>
          </div>
        </div>

        {/* Full-Width 4-Column Trust & Standards Strip Below Hero Split */}
        <div className="mt-10 pt-8 border-t border-slate-200 grid grid-cols-2 lg:grid-cols-4 gap-6 lg:gap-8">
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              12,400+
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Home jobs completed across 6 core trades
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              30 mins
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Average local response time for urgent repairs
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              Rs. 0
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Platform convenience fee on standard bookings
            </p>
          </div>
          <div>
            <p className="font-display text-2xl font-bold text-slate-900 tabular-nums">
              30 Days
            </p>
            <p className="mt-1 text-xs text-slate-500">
              Workmanship warranty on every completed visit
            </p>
          </div>
        </div>
      </div>
    </section>
  );
}
