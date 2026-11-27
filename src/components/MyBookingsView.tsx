import { useState } from 'react';
import {
  ArrowLeft,
  Calendar,
  CheckCircle2,
  Clock,
  MapPin,
  MessageSquare,
  Star,
  XCircle,
} from 'lucide-react';
import { TIME_SLOTS } from '../data/providers';
import { Booking, BookingStatus } from '../types';
import { ServiceImage } from './ServiceImage';

interface MyBookingsViewProps {
  bookings: Booking[];
  onBackToExplore: () => void;
  onReschedule: (bookingId: string, newDate: string, newSlot: string) => void;
  onCancelBooking: (bookingId: string) => void;
  onMarkCompleted: (bookingId: string) => void;
  onSubmitReview: (bookingId: string, rating: number, comment: string) => void;
  onContactProvider: (providerId: string) => void;
}

type BookingFilter = 'All' | BookingStatus;

export function MyBookingsView({
  bookings,
  onBackToExplore,
  onReschedule,
  onCancelBooking,
  onMarkCompleted,
  onSubmitReview,
  onContactProvider,
}: MyBookingsViewProps) {
  const [filter, setFilter] = useState<BookingFilter>('All');
  const [rescheduleId, setRescheduleId] = useState<string | null>(null);
  const [newDate, setNewDate] = useState<string>('Tomorrow');
  const [newSlot, setNewSlot] = useState<string>(TIME_SLOTS[0]);
  const [confirmCancelId, setConfirmCancelId] = useState<string | null>(null);

  // Review state per booking
  const [reviewingId, setReviewingId] = useState<string | null>(null);
  const [ratingDraft, setRatingDraft] = useState<number>(5);
  const [commentDraft, setCommentDraft] = useState<string>('');
  const [reviewError, setReviewError] = useState<string>('');

  const filteredBookings = bookings.filter((b) =>
    filter === 'All' ? true : b.status === filter
  );

  const counts = {
    All: bookings.length,
    Upcoming: bookings.filter((b) => b.status === 'Upcoming').length,
    Completed: bookings.filter((b) => b.status === 'Completed').length,
    Cancelled: bookings.filter((b) => b.status === 'Cancelled').length,
  };

  const handleOpenReschedule = (booking: Booking) => {
    setRescheduleId(booking.id);
    setNewDate(booking.date);
    setNewSlot(booking.timeSlot);
    setConfirmCancelId(null);
  };

  const handleSaveReschedule = (bookingId: string) => {
    onReschedule(bookingId, newDate, newSlot);
    setRescheduleId(null);
  };

  const handleOpenReview = (bookingId: string) => {
    setReviewingId(bookingId);
    setRatingDraft(5);
    setCommentDraft('');
    setReviewError('');
  };

  const handleReviewSubmit = (e: React.FormEvent, bookingId: string) => {
    e.preventDefault();
    if (!commentDraft.trim() || commentDraft.trim().length < 5) {
      setReviewError('Please write a brief note about the service experience.');
      return;
    }
    onSubmitReview(bookingId, ratingDraft, commentDraft.trim());
    setReviewingId(null);
    setCommentDraft('');
    setReviewError('');
  };

  return (
    <section className="max-w-5xl mx-auto px-6 lg:px-8 py-12 min-h-[70vh]">
      <div className="flex flex-col sm:flex-row sm:items-end justify-between gap-4 pb-6 border-b border-slate-200">
        <div>
          <button
            type="button"
            onClick={onBackToExplore}
            className="inline-flex items-center gap-1.5 text-sm font-medium text-[#1D4ED8] hover:underline mb-3 cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to All Services</span>
          </button>
          <h1 className="font-display text-3xl font-bold tracking-tight text-slate-900">
            My Bookings
          </h1>
          <p className="mt-1 text-sm text-slate-600">
            Track upcoming technician visits, reschedule time slots, and rate completed jobs.
          </p>
        </div>

        {/* Filter Segmented Control */}
        <div className="inline-flex items-center gap-1 p-1 bg-slate-100 rounded-lg self-start sm:self-auto">
          {(['All', 'Upcoming', 'Completed', 'Cancelled'] as const).map((tab) => (
            <button
              key={tab}
              type="button"
              onClick={() => setFilter(tab)}
              className={`px-3 py-1.5 text-xs font-medium rounded-md transition-colors whitespace-nowrap tabular-nums cursor-pointer ${
                filter === tab
                  ? 'bg-white text-slate-900 shadow-sm'
                  : 'text-slate-600 hover:text-slate-900'
              }`}
            >
              {tab} ({counts[tab]})
            </button>
          ))}
        </div>
      </div>

      {/* Bookings List */}
      <div className="mt-8 space-y-5">
        {filteredBookings.length === 0 ? (
          <div className="p-12 bg-white border border-slate-200 rounded-xl text-center space-y-3">
            <p className="font-display text-lg font-semibold text-slate-900">
              No {filter === 'All' ? '' : filter.toLowerCase()} bookings yet
            </p>
            <p className="text-sm text-slate-600 max-w-md mx-auto">
              Browse verified local electricians, plumbers, AC technicians, and home cleaners to
              schedule your next appointment.
            </p>
            <button
              type="button"
              onClick={onBackToExplore}
              className="mt-2 px-5 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
            >
              Explore Services
            </button>
          </div>
        ) : (
          filteredBookings.map((booking) => (
            <article
              key={booking.id}
              className="bg-white border border-slate-200 rounded-xl overflow-hidden"
            >
              <div className="p-5 sm:p-6 flex flex-col md:flex-row gap-5 justify-between">
                {/* Left Info */}
                <div className="flex gap-4 items-start">
                  <div className="w-20 h-20 rounded-lg overflow-hidden border border-slate-200 bg-slate-100 shrink-0 hidden sm:block">
                    <ServiceImage
                      src={booking.providerImageUrl}
                      alt={booking.providerName}
                      label={booking.providerCategory}
                      className="w-full h-full object-cover"
                    />
                  </div>

                  <div className="space-y-1.5">
                    <div className="flex flex-wrap items-center gap-x-2.5 gap-y-1 text-xs">
                      <span className="font-mono font-medium text-slate-500 tabular-nums">
                        {booking.referenceCode}
                      </span>
                      <span aria-hidden="true" className="text-slate-300">
                        ·
                      </span>
                      {/* Explicit icon + text status (Never color-only or pill spam) */}
                      {booking.status === 'Upcoming' && (
                        <span className="inline-flex items-center gap-1 font-semibold text-[#1D4ED8]">
                          <Clock className="w-3.5 h-3.5" />
                          Upcoming
                        </span>
                      )}
                      {booking.status === 'Completed' && (
                        <span className="inline-flex items-center gap-1 font-semibold text-emerald-700">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          Completed
                        </span>
                      )}
                      {booking.status === 'Cancelled' && (
                        <span className="inline-flex items-center gap-1 font-semibold text-slate-500">
                          <XCircle className="w-3.5 h-3.5" />
                          Cancelled
                        </span>
                      )}
                    </div>

                    <h2 className="font-display text-lg font-bold text-slate-900">
                      {booking.taskTitle}
                    </h2>
                    <p className="text-sm text-slate-600">
                      With <span className="font-medium text-slate-900">{booking.providerName}</span>{' '}
                      · {booking.providerCategory} · {booking.providerArea}
                    </p>

                    <div className="pt-1 flex flex-wrap items-center gap-x-4 gap-y-1 text-xs text-slate-600 tabular-nums">
                      <span className="inline-flex items-center gap-1.5">
                        <Calendar className="w-3.5 h-3.5 text-slate-400" />
                        {booking.date} · {booking.timeSlot}
                      </span>
                      <span className="inline-flex items-center gap-1.5">
                        <MapPin className="w-3.5 h-3.5 text-slate-400" />
                        <span className="truncate max-w-xs sm:max-w-md">{booking.address}</span>
                      </span>
                    </div>
                  </div>
                </div>

                {/* Right Price & Primary Actions */}
                <div className="flex flex-col md:items-end justify-between gap-4 shrink-0 border-t md:border-t-0 pt-4 md:pt-0 border-slate-100">
                  <div className="md:text-right">
                    <p className="text-xs text-slate-500">Agreed Rate</p>
                    <p className="font-mono text-lg font-bold text-slate-900 tabular-nums">
                      Rs. {booking.price.toLocaleString('en-PK')}
                    </p>
                  </div>

                  <div className="flex flex-wrap items-center gap-2">
                    <button
                      type="button"
                      onClick={() => onContactProvider(booking.providerId)}
                      className="inline-flex items-center gap-1.5 px-3 py-2 text-xs font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                    >
                      <MessageSquare className="w-3.5 h-3.5" />
                      <span>Contact Pro</span>
                    </button>

                    {booking.status === 'Upcoming' && (
                      <>
                        <button
                          type="button"
                          onClick={() => handleOpenReschedule(booking)}
                          className="px-3 py-2 text-xs font-medium text-slate-700 border border-slate-200 hover:border-slate-300 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Reschedule
                        </button>
                        <button
                          type="button"
                          onClick={() => onMarkCompleted(booking.id)}
                          className="px-3 py-2 text-xs font-semibold text-white bg-emerald-700 hover:bg-emerald-800 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Mark Done
                        </button>
                        <button
                          type="button"
                          onClick={() => setConfirmCancelId(booking.id)}
                          className="px-3 py-2 text-xs font-medium text-red-700 hover:bg-red-50 rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                        >
                          Cancel
                        </button>
                      </>
                    )}

                    {booking.status === 'Completed' && !booking.userReview && (
                      <button
                        type="button"
                        onClick={() => handleOpenReview(booking.id)}
                        className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg transition-colors cursor-pointer whitespace-nowrap"
                      >
                        Rate & Review
                      </button>
                    )}
                  </div>
                </div>
              </div>

              {/* Inline Reschedule Panel */}
              {rescheduleId === booking.id && (
                <div className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 flex flex-col sm:flex-row sm:items-end justify-between gap-4">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 flex-1">
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        New Date
                      </label>
                      <select
                        value={newDate}
                        onChange={(e) => setNewDate(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      >
                        <option value="Today">Today</option>
                        <option value="Tomorrow">Tomorrow</option>
                        <option value="29 Nov 2026">29 Nov 2026</option>
                        <option value="30 Nov 2026">30 Nov 2026</option>
                        <option value="1 Dec 2026">1 Dec 2026</option>
                      </select>
                    </div>
                    <div>
                      <label className="block text-xs font-medium text-slate-600 mb-1">
                        New Time Slot
                      </label>
                      <select
                        value={newSlot}
                        onChange={(e) => setNewSlot(e.target.value)}
                        className="w-full px-3 py-2 text-sm bg-white border border-slate-300 rounded-lg"
                      >
                        {TIME_SLOTS.map((slot) => (
                          <option key={slot} value={slot}>
                            {slot}
                          </option>
                        ))}
                      </select>
                    </div>
                  </div>

                  <div className="flex items-center gap-2 shrink-0">
                    <button
                      type="button"
                      onClick={() => setRescheduleId(null)}
                      className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
                    >
                      Dismiss
                    </button>
                    <button
                      type="button"
                      onClick={() => handleSaveReschedule(booking.id)}
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                    >
                      Save New Slot
                    </button>
                  </div>
                </div>
              )}

              {/* Inline Cancel Confirmation */}
              {confirmCancelId === booking.id && (
                <div className="px-6 py-3.5 bg-red-50 border-t border-red-200 flex flex-wrap items-center justify-between gap-3">
                  <p className="text-xs font-medium text-red-900">
                    Cancel appointment {booking.referenceCode} with {booking.providerName}?
                  </p>
                  <div className="flex items-center gap-2">
                    <button
                      type="button"
                      onClick={() => setConfirmCancelId(null)}
                      className="px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
                    >
                      Keep Booking
                    </button>
                    <button
                      type="button"
                      onClick={() => {
                        onCancelBooking(booking.id);
                        setConfirmCancelId(null);
                      }}
                      className="px-3 py-1.5 text-xs font-semibold text-white bg-red-600 hover:bg-red-700 rounded-lg cursor-pointer"
                    >
                      Yes, Cancel
                    </button>
                  </div>
                </div>
              )}

              {/* Inline Rate & Review Form */}
              {reviewingId === booking.id && (
                <form
                  onSubmit={(e) => handleReviewSubmit(e, booking.id)}
                  className="px-6 py-4 bg-[#F8FAFC] border-t border-slate-200 space-y-3"
                >
                  <div className="flex flex-wrap items-center justify-between gap-2">
                    <p className="text-sm font-semibold text-slate-900">
                      Rate {booking.providerName}’s service
                    </p>
                    <div className="flex items-center gap-1">
                      {[1, 2, 3, 4, 5].map((star) => (
                        <button
                          key={star}
                          type="button"
                          onClick={() => setRatingDraft(star)}
                          aria-label={`Rate ${star} out of 5 stars`}
                          className="p-1 cursor-pointer"
                        >
                          <Star
                            className={`w-5 h-5 ${
                              star <= ratingDraft
                                ? 'fill-amber-500 text-amber-500'
                                : 'text-slate-300'
                            }`}
                          />
                        </button>
                      ))}
                    </div>
                  </div>

                  <textarea
                    rows={2}
                    value={commentDraft}
                    onChange={(e) => {
                      setCommentDraft(e.target.value);
                      setReviewError('');
                    }}
                    placeholder="Share how punctual, tidy, and effective the service was..."
                    className="w-full px-3.5 py-2 text-sm bg-white border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                  {reviewError && <p className="text-xs text-red-600">{reviewError}</p>}

                  <div className="flex items-center justify-end gap-2">
                    <button
                      type="button"
                      onClick={() => setReviewingId(null)}
                      className="px-3.5 py-2 text-xs font-medium text-slate-700 bg-white border border-slate-200 rounded-lg cursor-pointer"
                    >
                      Cancel
                    </button>
                    <button
                      type="submit"
                      className="px-4 py-2 text-xs font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
                    >
                      Submit Review
                    </button>
                  </div>
                </form>
              )}

              {/* Submitted Review Display */}
              {booking.userReview && (
                <div className="px-6 py-3.5 bg-[#F8FAFC] border-t border-slate-200 flex flex-col sm:flex-row sm:items-center justify-between gap-2">
                  <div className="space-y-0.5">
                    <div className="flex items-center gap-2 text-xs font-semibold text-slate-900">
                      <span>Your Review</span>
                      <span className="inline-flex items-center gap-0.5 text-amber-500">
                        {Array.from({ length: booking.userReview.rating }).map((_, idx) => (
                          <Star key={idx} className="w-3.5 h-3.5 fill-amber-500" />
                        ))}
                      </span>
                    </div>
                    <p className="text-xs text-slate-600">“{booking.userReview.comment}”</p>
                  </div>
                  <span className="text-xs text-slate-400 tabular-nums shrink-0">
                    Reviewed {booking.userReview.submittedAt}
                  </span>
                </div>
              )}
            </article>
          ))
        )}
      </div>
    </section>
  );
}
