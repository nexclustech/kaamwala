import { useState } from 'react';
import { Menu, X } from 'lucide-react';

export type AppView = 'explore' | 'bookings';

interface HeaderProps {
  activeView: AppView;
  upcomingCount: number;
  onNavigate: (view: AppView, sectionId?: string) => void;
  onBookPrimary: () => void;
}

export function Header({
  activeView,
  upcomingCount,
  onNavigate,
  onBookPrimary,
}: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleLinkClick = (view: AppView, sectionId?: string) => {
    setMobileMenuOpen(false);
    onNavigate(view, sectionId);
  };

  return (
    <header className="sticky top-0 z-40 bg-white/95 backdrop-blur-sm border-b border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 h-16 flex items-center justify-between gap-8">
        {/* Zone 1: Single text element wordmark */}
        <button
          type="button"
          onClick={() => handleLinkClick('explore', 'top')}
          className="font-display text-xl font-bold tracking-tight text-slate-900 whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
        >
          KaamWala
        </button>

        {/* Zone 2: 4 concise single-line text navigation links */}
        <nav
          aria-label="Primary Navigation"
          className="hidden md:flex items-center gap-7 text-sm font-medium text-slate-600"
        >
          <button
            type="button"
            onClick={() => handleLinkClick('explore', 'services-directory')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
              activeView === 'explore'
                ? 'border-transparent hover:border-slate-900 hover:text-slate-900'
                : 'border-transparent hover:border-slate-900 hover:text-slate-900'
            }`}
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('explore', 'services-directory')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-slate-900 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
          >
            Professionals
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('explore', 'how-it-works')}
            className="whitespace-nowrap shrink-0 py-1 border-b-2 border-transparent hover:border-slate-900 hover:text-slate-900 transition-colors cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8]"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('bookings')}
            className={`whitespace-nowrap shrink-0 py-1 border-b-2 transition-colors cursor-pointer tabular-nums focus-visible:outline-2 focus-visible:outline-offset-4 focus-visible:outline-[#1D4ED8] ${
              activeView === 'bookings'
                ? 'border-[#1D4ED8] text-[#1D4ED8] font-semibold'
                : 'border-transparent hover:border-slate-900 hover:text-slate-900'
            }`}
          >
            {upcomingCount > 0 ? `My Bookings (${upcomingCount})` : 'My Bookings'}
          </button>
        </nav>

        {/* Zone 3: 1 primary action */}
        <div className="flex items-center gap-3 shrink-0">
          <button
            type="button"
            onClick={() => {
              setMobileMenuOpen(false);
              onBookPrimary();
            }}
            className="hidden sm:inline-flex items-center justify-center px-4 py-2 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap shrink-0 cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
          >
            Book a Service
          </button>
          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label={mobileMenuOpen ? 'Close menu' : 'Open menu'}
            aria-expanded={mobileMenuOpen}
            className="md:hidden inline-flex items-center justify-center w-11 h-11 rounded-lg border border-slate-200 text-slate-700 hover:bg-slate-50 cursor-pointer"
          >
            {mobileMenuOpen ? <X className="w-5 h-5" /> : <Menu className="w-5 h-5" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="md:hidden border-t border-slate-200 bg-white px-6 py-4 space-y-2">
          <button
            type="button"
            onClick={() => handleLinkClick('explore', 'services-directory')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            Services
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('explore', 'services-directory')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            Professionals
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('explore', 'how-it-works')}
            className="block w-full text-left py-2.5 text-sm font-medium text-slate-700 hover:text-slate-900"
          >
            How It Works
          </button>
          <button
            type="button"
            onClick={() => handleLinkClick('bookings')}
            className={`block w-full text-left py-2.5 text-sm font-medium ${
              activeView === 'bookings' ? 'text-[#1D4ED8] font-semibold' : 'text-slate-700'
            }`}
          >
            {upcomingCount > 0 ? `My Bookings (${upcomingCount})` : 'My Bookings'}
          </button>
          <div className="pt-2">
            <button
              type="button"
              onClick={() => {
                setMobileMenuOpen(false);
                onBookPrimary();
              }}
              className="w-full py-2.5 px-4 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg"
            >
              Book a Service
            </button>
          </div>
        </div>
      )}
    </header>
  );
}
