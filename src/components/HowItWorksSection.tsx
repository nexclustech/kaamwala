import { Star } from 'lucide-react';

const STEPS = [
  {
    number: '01.',
    title: 'Explore & Compare Verified Pros',
    description:
      'Filter by trade, neighborhood, and availability. Inspect complete rate cards and compare up to three professionals side-by-side before you book.',
  },
  {
    number: '02.',
    title: 'Schedule Your Preferred Slot',
    description:
      'Pick a morning, afternoon, or evening arrival window that fits your day. Message the professional directly if you want to share photos or job notes first.',
  },
  {
    number: '03.',
    title: 'Transparent Billing & Review',
    description:
      'Pay the exact agreed rate card amount after the work is inspected. Rate your experience and manage warranties or follow-up visits inside My Bookings.',
  },
];

const TESTIMONIALS = [
  {
    quote:
      'Our split AC stopped cooling mid-afternoon. I compared two local technicians on KaamWala, booked a 3 PM slot, and Sanaullah’s crew cleared the choked drain and washed the coil for the exact Rs. 2,500 listed.',
    name: 'Saad Mansoor',
    context: 'Block 2, Clifton, Karachi · AC Jet-Wash Service',
    rating: 5,
  },
  {
    quote:
      'No hidden inspection surprises. Tariq traced our tripping kitchen UPS breaker in twenty minutes, replaced the faulty breaker cleanly, and the 30-day warranty gave us peace of mind.',
    name: 'Hira Tariq',
    context: 'Block 13-D, Gulshan-e-Iqbal · DB Breaker Diagnosis',
    rating: 5,
  },
  {
    quote:
      'Being able to message Imran with details of our leaking kitchen mixer before confirming saved a second hardware trip. He arrived in DHA Phase 6 with the right cartridge on the first visit.',
    name: 'Amina Farooq',
    context: 'Khayaban-e-Ittehad, DHA Phase 6 · Mixer Tap Repair',
    rating: 5,
  },
];

export function HowItWorksSection() {
  return (
    <section id="how-it-works" className="bg-white border-t border-slate-200">
      <div className="max-w-7xl mx-auto px-6 lg:px-8 py-16">
        <div className="max-w-2xl">
          <h2 className="font-display text-2xl sm:text-3xl font-bold tracking-tight text-slate-900">
            How KaamWala Works
          </h2>
          <p className="mt-2 text-base text-slate-600">
            Built to remove guesswork from everyday home repairs—clear upfront rates,
            direct communication, and accountable local workmanship.
          </p>
        </div>

        {/* 3 Editorial Numbered Steps */}
        <div className="mt-10 grid grid-cols-1 md:grid-cols-3 gap-8">
          {STEPS.map((step) => (
            <div
              key={step.number}
              className="p-6 bg-[#F8FAFC] border border-slate-200 rounded-xl"
            >
              <span className="font-mono text-sm font-semibold text-[#1D4ED8] tabular-nums">
                {step.number}
              </span>
              <h3 className="mt-3 font-display text-lg font-semibold text-slate-900">
                {step.title}
              </h3>
              <p className="mt-2 text-sm text-slate-600 leading-relaxed">
                {step.description}
              </p>
            </div>
          ))}
        </div>

        {/* Adjacent Verified Customer Outcomes */}
        <div className="mt-14 pt-12 border-t border-slate-200">
          <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 mb-8">
            <div>
              <h3 className="font-display text-xl sm:text-2xl font-bold text-slate-900">
                Recent Homeowner Reviews
              </h3>
              <p className="mt-1 text-sm text-slate-600">
                Feedback submitted after completed bookings across neighborhoods.
              </p>
            </div>
            <p className="text-sm font-medium text-slate-700 tabular-nums">
              4.85 average rating across 1,430+ verified reviews
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {TESTIMONIALS.map((item) => (
              <blockquote
                key={item.name}
                className="p-6 bg-white border border-slate-200 rounded-xl flex flex-col justify-between"
              >
                <div>
                  <div className="flex items-center gap-1 text-amber-500 mb-3">
                    {Array.from({ length: item.rating }).map((_, idx) => (
                      <Star key={idx} className="w-4 h-4 fill-amber-500" aria-hidden="true" />
                    ))}
                  </div>
                  <p className="text-sm text-slate-700 leading-relaxed">“{item.quote}”</p>
                </div>
                <footer className="mt-5 pt-4 border-t border-slate-100">
                  <p className="text-sm font-semibold text-slate-900">{item.name}</p>
                  <p className="text-xs text-slate-500 mt-0.5">{item.context}</p>
                </footer>
              </blockquote>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
