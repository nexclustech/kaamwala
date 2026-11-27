import { CheckCircle2, Clock, MessageSquare, ShieldCheck, Star, X } from 'lucide-react';
import { Provider, ServiceTask } from '../types';
import { ServiceImage } from './ServiceImage';

interface ProviderDetailModalProps {
  provider: Provider | null;
  onClose: () => void;
  onBookTask: (provider: Provider, task?: ServiceTask) => void;
  onContact: (provider: Provider) => void;
}

export function ProviderDetailModal({
  provider,
  onClose,
  onBookTask,
  onContact,
}: ProviderDetailModalProps) {
  if (!provider) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="provider-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-3xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        {/* Modal Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <div className="min-w-0">
            <p className="text-xs font-medium text-[#1D4ED8]">{provider.category}</p>
            <h2
              id="provider-modal-title"
              className="font-display text-xl font-bold text-slate-900 truncate"
            >
              {provider.name} · {provider.businessName}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close service details"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 hover:text-slate-900 cursor-pointer shrink-0"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Scrollable Body */}
        <div className="flex-1 overflow-y-auto p-6 space-y-8">
          {/* Overview Split */}
          <div className="grid grid-cols-1 sm:grid-cols-12 gap-6 items-start">
            <div className="sm:col-span-5 aspect-[4/3] rounded-lg overflow-hidden border border-slate-200 bg-slate-100">
              <ServiceImage
                src={provider.imageUrl}
                alt={`${provider.name} working as ${provider.category}`}
                label={provider.category}
                className="w-full h-full object-cover"
              />
            </div>

            <div className="sm:col-span-7 space-y-3">
              <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-sm text-slate-600 tabular-nums">
                <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                  <Star className="w-4 h-4 fill-amber-500 text-amber-500" />
                  {provider.rating.toFixed(1)} ({provider.reviewCount} reviews)
                </span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{provider.jobsCompleted} jobs completed</span>
                <span aria-hidden="true" className="text-slate-300">
                  ·
                </span>
                <span>{provider.experienceYears} yrs exp</span>
              </div>

              <p className="text-sm text-slate-700 leading-relaxed">{provider.bio}</p>

              <div className="pt-2 space-y-2 text-xs text-slate-600">
                <div className="flex items-center gap-2">
                  <ShieldCheck className="w-4 h-4 text-[#1D4ED8] shrink-0" />
                  <span>{provider.verifiedLabel}</span>
                </div>
                <div className="flex items-center gap-2">
                  <CheckCircle2 className="w-4 h-4 text-emerald-700 shrink-0" />
                  <span>{provider.warranty}</span>
                </div>
                <div className="flex items-center gap-2">
                  <Clock className="w-4 h-4 text-slate-500 shrink-0" />
                  <span>
                    Serves {provider.area}, {provider.city} · Responds {provider.responseTime.toLowerCase()}
                  </span>
                </div>
              </div>
            </div>
          </div>

          {/* Transparent Rate Card */}
          <div>
            <div className="flex items-baseline justify-between gap-4 mb-3">
              <h3 className="font-display text-lg font-semibold text-slate-900">
                Service Rate Card & Pricing
              </h3>
              <span className="text-xs text-slate-500 tabular-nums">
                {provider.visitFee === 0
                  ? 'Zero inspection fee'
                  : `Rs. ${provider.visitFee.toLocaleString('en-PK')} inspection fee (waived on repair)`}
              </span>
            </div>

            <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 overflow-hidden">
              {provider.rateCard.map((task) => (
                <div
                  key={task.id}
                  className="p-4 flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white hover:bg-slate-50/70 transition-colors"
                >
                  <div className="space-y-1">
                    <div className="flex items-center gap-2 text-sm font-semibold text-slate-900">
                      <span>{task.title}</span>
                      <span className="text-xs font-normal text-slate-400">·</span>
                      <span className="text-xs font-normal text-slate-500 tabular-nums">
                        {task.duration}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600 leading-relaxed">
                      {task.description}
                    </p>
                  </div>

                  <div className="flex items-center justify-between sm:justify-end gap-4 shrink-0">
                    <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                      Rs. {task.price.toLocaleString('en-PK')}
                    </span>
                    <button
                      type="button"
                      onClick={() => onBookTask(provider, task)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                    >
                      Select & Book
                    </button>
                  </div>
                </div>
              ))}
            </div>
          </div>

          {/* Customer Reviews */}
          <div>
            <h3 className="font-display text-lg font-semibold text-slate-900 mb-3">
              Customer Reviews ({provider.reviews.length})
            </h3>
            <div className="space-y-3">
              {provider.reviews.map((review) => (
                <div
                  key={review.id}
                  className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <div className="text-sm font-semibold text-slate-900">
                      {review.customerName}{' '}
                      <span className="font-normal text-xs text-slate-500">
                        · {review.area}
                      </span>
                    </div>
                    <div className="flex items-center gap-2 text-xs text-slate-500 tabular-nums">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {review.rating}.0
                      </span>
                      <span>·</span>
                      <span>{review.date}</span>
                    </div>
                  </div>
                  <p className="mt-1 text-xs font-medium text-[#1D4ED8]">
                    {review.serviceTitle}
                  </p>
                  <p className="mt-2 text-sm text-slate-700 leading-relaxed">
                    {review.comment}
                  </p>
                </div>
              ))}
            </div>
          </div>
        </div>

        {/* Sticky Footer */}
        <div className="px-6 py-4 bg-slate-50 border-t border-slate-200 flex items-center justify-between gap-4">
          <button
            type="button"
            onClick={() => onContact(provider)}
            className="inline-flex items-center gap-2 px-4 py-2.5 text-sm font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            <MessageSquare className="w-4 h-4" />
            <span>Message / Call Pro</span>
          </button>

          <button
            type="button"
            onClick={() => onBookTask(provider, provider.rateCard[0])}
            className="px-6 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
          >
            Book Appointment
          </button>
        </div>
      </div>
    </div>
  );
}
