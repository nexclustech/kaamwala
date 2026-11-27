import { Check, MessageSquare, Star } from 'lucide-react';
import { Provider } from '../types';
import { ServiceImage } from './ServiceImage';

interface ProviderCardProps {
  provider: Provider;
  isSelectedForCompare: boolean;
  compareLimitReached: boolean;
  onViewDetails: (provider: Provider) => void;
  onBookNow: (provider: Provider) => void;
  onContact: (provider: Provider) => void;
  onToggleCompare: (providerId: string) => void;
}

export function ProviderCard({
  provider,
  isSelectedForCompare,
  compareLimitReached,
  onViewDetails,
  onBookNow,
  onContact,
  onToggleCompare,
}: ProviderCardProps) {
  return (
    <article className="group bg-white border border-slate-200 rounded-xl overflow-hidden flex flex-col transition-all duration-200 hover:-translate-y-0.5 hover:shadow-md">
      {/* 4:3 Trade Photography */}
      <button
        type="button"
        onClick={() => onViewDetails(provider)}
        className="block w-full aspect-[4/3] bg-slate-100 overflow-hidden cursor-pointer text-left focus-visible:outline-2 focus-visible:outline-inset focus-visible:outline-[#1D4ED8]"
        aria-label={`View service details and pricing for ${provider.name}`}
      >
        <ServiceImage
          src={provider.imageUrl}
          alt={`${provider.name} — ${provider.category} in ${provider.area}`}
          label={provider.category}
          className="w-full h-full object-cover transition-transform duration-300 group-hover:scale-[1.02]"
        />
      </button>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between gap-4">
        <div>
          {/* Clean Unboxed Metadata Line (Zero-Pill Discipline) */}
          <div className="flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-slate-500">
            <span className="font-semibold text-[#1D4ED8]">{provider.category}</span>
            <span aria-hidden="true">·</span>
            <span>{provider.area}</span>
            <span aria-hidden="true">·</span>
            <span className="tabular-nums">{provider.experienceYears} yrs exp</span>
          </div>

          {/* Provider Title & Business */}
          <div className="mt-2 flex items-start justify-between gap-3">
            <div>
              <h3 className="font-display text-lg font-semibold text-slate-900 leading-snug">
                <button
                  type="button"
                  onClick={() => onViewDetails(provider)}
                  className="hover:text-[#1D4ED8] transition-colors text-left cursor-pointer"
                >
                  {provider.name}
                </button>
              </h3>
              <p className="text-xs text-slate-500 mt-0.5">{provider.businessName}</p>
            </div>

            {/* Rating & Reviews */}
            <div className="flex items-center gap-1 text-xs font-semibold text-slate-900 tabular-nums shrink-0 pt-0.5">
              <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" aria-hidden="true" />
              <span>{provider.rating.toFixed(1)}</span>
              <span className="font-normal text-slate-500">({provider.reviewCount})</span>
            </div>
          </div>

          {/* Concise Bio */}
          <p className="mt-2.5 text-sm text-slate-600 line-clamp-2 leading-relaxed">
            {provider.bio}
          </p>

          {/* Verified & Response Metadata */}
          <div className="mt-3 flex items-center flex-wrap gap-x-2 gap-y-1 text-xs text-slate-500 tabular-nums">
            <span>{provider.jobsCompleted} jobs done</span>
            <span aria-hidden="true">·</span>
            <span>{provider.responseTime}</span>
          </div>
        </div>

        {/* Pricing Baseline & Action Row */}
        <div className="pt-4 border-t border-slate-100 space-y-3">
          <div className="flex items-baseline justify-between gap-2">
            <div>
              <span className="text-xs text-slate-500">Starts at </span>
              <span className="font-mono text-base font-semibold text-slate-900 tabular-nums">
                Rs. {provider.startingPrice.toLocaleString('en-PK')}
              </span>
            </div>
            <span className="text-xs text-slate-500 tabular-nums">
              {provider.visitFee === 0
                ? 'Free inspection'
                : `Rs. ${provider.visitFee.toLocaleString('en-PK')} visit fee`}
            </span>
          </div>

          <div className="flex items-center gap-2">
            <button
              type="button"
              onClick={() => onBookNow(provider)}
              className="flex-1 py-2.5 px-3 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer focus-visible:outline-2 focus-visible:outline-offset-2 focus-visible:outline-[#1D4ED8]"
            >
              Book Now
            </button>
            <button
              type="button"
              onClick={() => onViewDetails(provider)}
              className="py-2.5 px-3 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors whitespace-nowrap cursor-pointer"
            >
              Rate Card
            </button>
            <button
              type="button"
              onClick={() => onContact(provider)}
              aria-label={`Contact ${provider.name}`}
              title="Message or call provider"
              className="p-2.5 text-slate-600 border border-slate-200 hover:border-slate-300 hover:text-slate-900 rounded-lg transition-colors cursor-pointer"
            >
              <MessageSquare className="w-4 h-4" />
            </button>
            <button
              type="button"
              onClick={() => onToggleCompare(provider.id)}
              disabled={!isSelectedForCompare && compareLimitReached}
              aria-pressed={isSelectedForCompare}
              aria-label={
                isSelectedForCompare
                  ? `Remove ${provider.name} from compare`
                  : `Add ${provider.name} to compare`
              }
              className={`py-2.5 px-2.5 text-xs font-medium rounded-lg border transition-colors whitespace-nowrap cursor-pointer inline-flex items-center gap-1 ${
                isSelectedForCompare
                  ? 'border-[#1D4ED8] bg-[#1D4ED8]/10 text-[#1D4ED8]'
                  : compareLimitReached
                  ? 'border-slate-200 text-slate-300 cursor-not-allowed'
                  : 'border-slate-200 text-slate-600 hover:border-slate-300 hover:text-slate-900'
              }`}
            >
              {isSelectedForCompare && <Check className="w-3.5 h-3.5" />}
              <span>{isSelectedForCompare ? 'Added' : 'Compare'}</span>
            </button>
          </div>
        </div>
      </div>
    </article>
  );
}
