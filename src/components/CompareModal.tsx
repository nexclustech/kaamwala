import { Star, Trash2, X } from 'lucide-react';
import { Provider } from '../types';

interface CompareModalProps {
  isOpen: boolean;
  providers: Provider[];
  onClose: () => void;
  onRemove: (providerId: string) => void;
  onBook: (provider: Provider) => void;
}

export function CompareModal({
  isOpen,
  providers,
  onClose,
  onRemove,
  onBook,
}: CompareModalProps) {
  if (!isOpen) return null;

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="compare-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-4xl max-h-[90vh] flex flex-col overflow-hidden shadow-xl">
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">Side-by-Side Comparison</p>
            <h2
              id="compare-modal-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              Compare Service Professionals ({providers.length}/3)
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close comparison"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex-1 overflow-auto p-6">
          {providers.length === 0 ? (
            <div className="py-12 text-center text-sm text-slate-600">
              Select at least 2 professionals using the “Compare” button on any card to
              compare pricing, ratings, and warranties.
            </div>
          ) : (
            <table className="w-full text-left border-collapse min-w-[600px]">
              <thead>
                <tr className="border-b border-slate-200">
                  <th className="py-3 pr-4 text-xs font-semibold text-slate-500 w-40 align-top">
                    Metric
                  </th>
                  {providers.map((pro) => (
                    <th key={pro.id} className="py-3 px-4 align-top">
                      <div className="flex items-start justify-between gap-2">
                        <div>
                          <p className="font-display text-base font-bold text-slate-900">
                            {pro.name}
                          </p>
                          <p className="text-xs font-normal text-slate-500 mt-0.5">
                            {pro.category} · {pro.area}
                          </p>
                        </div>
                        <button
                          type="button"
                          onClick={() => onRemove(pro.id)}
                          aria-label={`Remove ${pro.name} from comparison`}
                          className="p-1.5 text-slate-400 hover:text-red-600 rounded cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </th>
                  ))}
                </tr>
              </thead>
              <tbody className="divide-y divide-slate-200 text-sm">
                <tr>
                  <td className="py-3.5 pr-4 font-medium text-slate-600">Rating & Reviews</td>
                  {providers.map((pro) => (
                    <td key={pro.id} className="py-3.5 px-4 tabular-nums">
                      <span className="inline-flex items-center gap-1 font-semibold text-slate-900">
                        <Star className="w-3.5 h-3.5 fill-amber-500 text-amber-500" />
                        {pro.rating.toFixed(1)}
                      </span>{' '}
                      <span className="text-slate-500">({pro.reviewCount})</span>
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium text-slate-600">Starting Price</td>
                  {providers.map((pro) => (
                    <td
                      key={pro.id}
                      className="py-3.5 px-4 font-mono font-semibold text-slate-900 tabular-nums"
                    >
                      Rs. {pro.startingPrice.toLocaleString('en-PK')}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium text-slate-600">Visit / Inspection Fee</td>
                  {providers.map((pro) => (
                    <td key={pro.id} className="py-3.5 px-4 font-mono text-slate-700 tabular-nums">
                      {pro.visitFee === 0 ? 'Free' : `Rs. ${pro.visitFee.toLocaleString('en-PK')}`}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium text-slate-600">Jobs Completed</td>
                  {providers.map((pro) => (
                    <td key={pro.id} className="py-3.5 px-4 text-slate-700 tabular-nums">
                      {pro.jobsCompleted}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium text-slate-600">Experience</td>
                  {providers.map((pro) => (
                    <td key={pro.id} className="py-3.5 px-4 text-slate-700 tabular-nums">
                      {pro.experienceYears} years
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium text-slate-600">Response Time</td>
                  {providers.map((pro) => (
                    <td key={pro.id} className="py-3.5 px-4 text-slate-700">
                      {pro.responseTime}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium text-slate-600">Service Warranty</td>
                  {providers.map((pro) => (
                    <td key={pro.id} className="py-3.5 px-4 text-slate-700">
                      {pro.warranty}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-3.5 pr-4 font-medium text-slate-600">Verification</td>
                  {providers.map((pro) => (
                    <td key={pro.id} className="py-3.5 px-4 text-xs text-slate-600">
                      {pro.verifiedLabel}
                    </td>
                  ))}
                </tr>
                <tr>
                  <td className="py-4 pr-4 font-medium text-slate-600">Action</td>
                  {providers.map((pro) => (
                    <td key={pro.id} className="py-4 px-4">
                      <button
                        type="button"
                        onClick={() => {
                          onClose();
                          onBook(pro);
                        }}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors whitespace-nowrap cursor-pointer"
                      >
                        Book {pro.name.split(' ')[0]}
                      </button>
                    </td>
                  ))}
                </tr>
              </tbody>
            </table>
          )}
        </div>
      </div>
    </div>
  );
}
