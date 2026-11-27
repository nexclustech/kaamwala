import { ServiceCategory } from '../types';

interface FooterProps {
  onSelectCategory: (category: ServiceCategory) => void;
  onOpenBookings: () => void;
}

export function Footer({ onSelectCategory, onOpenBookings }: FooterProps) {
  return (
    <footer className="bg-slate-900 text-slate-300 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-12">
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 pb-10 border-b border-slate-800">
          <div className="md:col-span-5 space-y-3">
            <span className="font-display text-xl font-bold text-white tracking-tight">
              KaamWala
            </span>
            <p className="text-sm text-slate-400 max-w-sm leading-relaxed">
              Har Kaam Ka Asaan Hal! Karachi&apos;s trusted platform for verified
              electricians, plumbers, AC technicians, painters, carpenters, and deep
              cleaners at transparent upfront rates.
            </p>
            <p className="text-xs font-medium text-slate-300">
              KaamWala – Aapka Kaam, Hamari Zimmedari!
            </p>
          </div>

          <div className="md:col-span-4">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-3">
              Popular Trades
            </h3>
            <ul className="grid grid-cols-2 gap-y-2 gap-x-4 text-sm text-slate-400">
              {(
                [
                  'Electrician',
                  'Plumber',
                  'AC Technician',
                  'Painter',
                  'Carpenter',
                  'Cleaner',
                ] as const
              ).map((cat) => (
                <li key={cat}>
                  <button
                    type="button"
                    onClick={() => onSelectCategory(cat)}
                    className="hover:text-white transition-colors cursor-pointer"
                  >
                    {cat}
                  </button>
                </li>
              ))}
            </ul>
          </div>

          <div className="md:col-span-3">
            <h3 className="text-xs font-semibold text-white tracking-wide mb-3">
              Customer Support
            </h3>
            <ul className="space-y-2 text-sm text-slate-400">
              <li>
                <button
                  type="button"
                  onClick={onOpenBookings}
                  className="hover:text-white transition-colors cursor-pointer"
                >
                  Manage My Bookings
                </button>
              </li>
              <li>Karachi Helpline: +92 21 3584 2210</li>
              <li>support@kaamwala.pk</li>
            </ul>
          </div>
        </div>

        <div className="pt-6 flex flex-col sm:flex-row items-center justify-between gap-4 text-xs text-slate-500">
          <p>© {new Date().getFullYear()} KaamWala Karachi. All rights reserved.</p>
          <p>30-Day Workmanship Warranty · Serving DHA, Clifton, Gulshan, PECHS &amp; North Nazimabad</p>
        </div>
      </div>
    </footer>
  );
}
