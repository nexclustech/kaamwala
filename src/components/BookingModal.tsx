import { useEffect, useState } from 'react';
import { Calendar, CheckCircle2, Clock, X } from 'lucide-react';
import { TIME_SLOTS } from '../data/providers';
import { Booking, Provider, ServiceTask } from '../types';

interface BookingModalProps {
  provider: Provider | null;
  initialTask?: ServiceTask | null;
  onClose: () => void;
  onConfirmBooking: (booking: Booking) => void;
  onGoToBookings: () => void;
}

function getUpcomingDates(): { label: string; value: string }[] {
  const dates: { label: string; value: string }[] = [];
  const now = new Date();
  for (let i = 0; i < 6; i++) {
    const d = new Date(now);
    d.setDate(now.getDate() + i);
    const formatted = d.toLocaleDateString('en-PK', {
      day: 'numeric',
      month: 'short',
      year: 'numeric',
    });
    const label =
      i === 0 ? `Today (${formatted})` : i === 1 ? `Tomorrow (${formatted})` : formatted;
    dates.push({ label, value: i === 0 ? 'Today' : i === 1 ? 'Tomorrow' : formatted });
  }
  return dates;
}

export function BookingModal({
  provider,
  initialTask,
  onClose,
  onConfirmBooking,
  onGoToBookings,
}: BookingModalProps) {
  const dateOptions = getUpcomingDates();

  const [selectedTaskId, setSelectedTaskId] = useState<string>('');
  const [selectedDate, setSelectedDate] = useState<string>(dateOptions[1].value);
  const [selectedSlot, setSelectedSlot] = useState<string>(TIME_SLOTS[0]);
  const [customerName, setCustomerName] = useState<string>('Hamza Siddiqui');
  const [customerPhone, setCustomerPhone] = useState<string>('03008241905');
  const [address, setAddress] = useState<string>(
    'House 42-B, Street 8, DHA Phase 6, Karachi'
  );
  const [notes, setNotes] = useState<string>('');
  const [errors, setErrors] = useState<Record<string, string>>({});
  const [confirmedBooking, setConfirmedBooking] = useState<Booking | null>(null);

  useEffect(() => {
    if (provider) {
      setSelectedTaskId(initialTask?.id ?? provider.rateCard[0]?.id ?? '');
      setSelectedDate(dateOptions[1].value);
      setSelectedSlot(TIME_SLOTS[0]);
      setNotes('');
      setErrors({});
      setConfirmedBooking(null);
    }
  }, [provider, initialTask]);

  if (!provider) return null;

  const selectedTask =
    provider.rateCard.find((t) => t.id === selectedTaskId) ?? provider.rateCard[0];

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const newErrors: Record<string, string> = {};

    if (!customerName.trim() || customerName.trim().length < 2) {
      newErrors.customerName = 'Please enter your full name.';
    }
    const cleanDigits = customerPhone.replace(/\D/g, '');
    if (cleanDigits.length < 10) {
      newErrors.customerPhone = 'Enter a valid Pakistani mobile number (e.g. 0300 8241905).';
    }
    if (!address.trim() || address.trim().length < 10) {
      newErrors.address = 'Please enter your complete house/flat address in Karachi.';
    }

    if (Object.keys(newErrors).length > 0) {
      setErrors(newErrors);
      return;
    }

    const formattedPkPhone = cleanDigits.startsWith('92')
      ? `+${cleanDigits}`
      : cleanDigits.startsWith('0')
      ? `+92 ${cleanDigits.slice(1, 4)} ${cleanDigits.slice(4)}`
      : `+92 ${cleanDigits.slice(0, 3)} ${cleanDigits.slice(3)}`;

    const referenceCode = `KW-${Math.floor(1000 + Math.random() * 9000)}`;
    const newBooking: Booking = {
      id: `bk-${Date.now()}`,
      referenceCode,
      providerId: provider.id,
      providerName: provider.name,
      providerCategory: provider.category,
      providerArea: provider.area,
      providerPhone: provider.phone,
      providerImageUrl: provider.imageUrl,
      taskId: selectedTask.id,
      taskTitle: selectedTask.title,
      price: selectedTask.price,
      date: selectedDate,
      timeSlot: selectedSlot,
      customerName: customerName.trim(),
      customerPhone: formattedPkPhone,
      address: address.trim(),
      notes: notes.trim(),
      status: 'Upcoming',
      createdAt: new Date().toISOString(),
    };

    onConfirmBooking(newBooking);
    setConfirmedBooking(newBooking);
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="booking-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-2xl max-h-[92vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">
              {confirmedBooking ? 'Booking Confirmed' : `Schedule ${provider.category}`}
            </p>
            <h2
              id="booking-modal-title"
              className="font-display text-xl font-bold text-slate-900"
            >
              {confirmedBooking
                ? `Reference ${confirmedBooking.referenceCode}`
                : `Book ${provider.name}`}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close booking dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {confirmedBooking ? (
          <div className="p-6 space-y-6 overflow-y-auto">
            <div className="flex items-start gap-3 p-4 bg-emerald-50 border border-emerald-200 rounded-xl text-emerald-950">
              <CheckCircle2 className="w-5 h-5 text-emerald-700 shrink-0 mt-0.5" />
              <div>
                <p className="text-sm font-semibold">
                  Appointment scheduled with {confirmedBooking.providerName}
                </p>
                <p className="text-xs text-emerald-800 mt-1">
                  Your booking reference{' '}
                  <span className="font-mono font-semibold">
                    {confirmedBooking.referenceCode}
                  </span>{' '}
                  has been saved to My Bookings. Pay only after the work is completed.
                </p>
              </div>
            </div>

            <div className="border border-slate-200 rounded-xl divide-y divide-slate-200 text-sm">
              <div className="p-4 flex justify-between gap-4">
                <span className="text-slate-500">Service Selected</span>
                <span className="font-semibold text-slate-900 text-right">
                  {confirmedBooking.taskTitle}
                </span>
              </div>
              <div className="p-4 flex justify-between gap-4">
                <span className="text-slate-500">Date & Arrival Window</span>
                <span className="font-medium text-slate-900 text-right tabular-nums">
                  {confirmedBooking.date} · {confirmedBooking.timeSlot}
                </span>
              </div>
              <div className="p-4 flex justify-between gap-4">
                <span className="text-slate-500">Service Address</span>
                <span className="text-slate-900 text-right max-w-xs">
                  {confirmedBooking.address}
                </span>
              </div>
              <div className="p-4 flex justify-between gap-4 bg-slate-50">
                <span className="font-medium text-slate-700">Rate Card Total</span>
                <span className="font-mono text-base font-bold text-slate-900 tabular-nums">
                  Rs. {confirmedBooking.price.toLocaleString('en-PK')}
                </span>
              </div>
            </div>

            <div className="flex flex-col sm:flex-row items-center justify-end gap-3 pt-2">
              <button
                type="button"
                onClick={onClose}
                className="w-full sm:w-auto px-5 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Continue Browsing
              </button>
              <button
                type="button"
                onClick={() => {
                  onClose();
                  onGoToBookings();
                }}
                className="w-full sm:w-auto px-6 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
              >
                Manage in My Bookings
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Step 1: Service Selection */}
            <div>
              <label
                htmlFor="booking-service-select"
                className="block text-sm font-semibold text-slate-900 mb-2"
              >
                01. Select Service Task
              </label>
              <select
                id="booking-service-select"
                value={selectedTaskId}
                onChange={(e) => setSelectedTaskId(e.target.value)}
                className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1D4ED8]"
              >
                {provider.rateCard.map((task) => (
                  <option key={task.id} value={task.id}>
                    {task.title} — Rs. {task.price.toLocaleString('en-PK')} ({task.duration})
                  </option>
                ))}
              </select>
              <p className="mt-1.5 text-xs text-slate-500">{selectedTask?.description}</p>
            </div>

            {/* Step 2: Date & Time Slot */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
              <div>
                <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 mb-2">
                  <Calendar className="w-4 h-4 text-[#1D4ED8]" />
                  <span>02. Preferred Date</span>
                </label>
                <select
                  value={selectedDate}
                  onChange={(e) => setSelectedDate(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1D4ED8]"
                >
                  {dateOptions.map((d) => (
                    <option key={d.value} value={d.value}>
                      {d.label}
                    </option>
                  ))}
                </select>
              </div>

              <div>
                <label className="flex items-center gap-1.5 text-sm font-semibold text-slate-900 mb-2">
                  <Clock className="w-4 h-4 text-[#1D4ED8]" />
                  <span>03. Arrival Window</span>
                </label>
                <select
                  value={selectedSlot}
                  onChange={(e) => setSelectedSlot(e.target.value)}
                  className="w-full px-3.5 py-2.5 text-sm bg-white border border-slate-300 rounded-lg text-slate-900 focus:outline-none focus:border-[#1D4ED8]"
                >
                  {TIME_SLOTS.map((slot) => (
                    <option key={slot} value={slot}>
                      {slot}
                    </option>
                  ))}
                </select>
              </div>
            </div>

            {/* Step 3: Contact & Address */}
            <div className="space-y-4">
              <p className="text-sm font-semibold text-slate-900">
                04. Your Contact & Visit Address
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                <div>
                  <label
                    htmlFor="cust-name"
                    className="block text-xs font-medium text-slate-600 mb-1"
                  >
                    Full Name
                  </label>
                  <input
                    id="cust-name"
                    type="text"
                    value={customerName}
                    onChange={(e) => {
                      setCustomerName(e.target.value);
                      setErrors((prev) => ({ ...prev, customerName: '' }));
                    }}
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                  />
                  {errors.customerName && (
                    <p className="mt-1 text-xs text-red-600">{errors.customerName}</p>
                  )}
                </div>

                <div>
                  <label
                    htmlFor="cust-phone"
                    className="block text-xs font-medium text-slate-600 mb-1"
                  >
                    Mobile Number
                  </label>
                  <input
                    id="cust-phone"
                    type="tel"
                    value={customerPhone}
                    onChange={(e) => {
                      setCustomerPhone(e.target.value);
                      setErrors((prev) => ({ ...prev, customerPhone: '' }));
                    }}
                    placeholder="0300 8241905"
                    className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg tabular-nums focus:outline-none focus:border-[#1D4ED8]"
                  />
                  {errors.customerPhone && (
                    <p className="mt-1 text-xs text-red-600">{errors.customerPhone}</p>
                  )}
                </div>
              </div>

              <div>
                <label
                  htmlFor="cust-address"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  House / Flat No., Building & Landmark
                </label>
                <input
                  id="cust-address"
                  type="text"
                  value={address}
                  onChange={(e) => {
                    setAddress(e.target.value);
                    setErrors((prev) => ({ ...prev, address: '' }));
                  }}
                  className="w-full px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
                {errors.address && (
                  <p className="mt-1 text-xs text-red-600">{errors.address}</p>
                )}
              </div>

              <div>
                <label
                  htmlFor="cust-notes"
                  className="block text-xs font-medium text-slate-600 mb-1"
                >
                  Issue Details or Notes (Optional)
                </label>
                <textarea
                  id="cust-notes"
                  rows={2}
                  value={notes}
                  onChange={(e) => setNotes(e.target.value)}
                  placeholder="E.g., Floor number, parking gate instructions, or appliance model..."
                  className="w-full px-3.5 py-2 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
                />
              </div>
            </div>

            {/* Pricing Summary */}
            <div className="p-4 bg-[#F8FAFC] border border-slate-200 rounded-xl space-y-2 text-sm">
              <div className="flex justify-between text-slate-600">
                <span>{selectedTask?.title}</span>
                <span className="font-mono tabular-nums">
                  Rs. {selectedTask?.price.toLocaleString('en-PK')}
                </span>
              </div>
              <div className="flex justify-between text-slate-600">
                <span>KaamWala Platform Fee</span>
                <span className="font-mono tabular-nums">Rs. 0</span>
              </div>
              <div className="pt-2 border-t border-slate-200 flex justify-between font-semibold text-slate-900">
                <span>Payable After Service (Cash / JazzCash / Easypaisa)</span>
                <span className="font-mono text-base tabular-nums">
                  Rs. {selectedTask?.price.toLocaleString('en-PK')}
                </span>
              </div>
            </div>

            <div className="flex items-center justify-end gap-3 pt-1">
              <button
                type="button"
                onClick={onClose}
                className="px-4 py-2.5 text-sm font-medium text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg cursor-pointer"
              >
                Cancel
              </button>
              <button
                type="submit"
                className="px-6 py-2.5 text-sm font-semibold text-white bg-[#1D4ED8] hover:bg-[#1E40AF] rounded-lg cursor-pointer"
              >
                Confirm Booking
              </button>
            </div>
          </form>
        )}
      </div>
    </div>
  );
}
