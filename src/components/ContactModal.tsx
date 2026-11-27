import { useState } from 'react';
import { Check, Copy, Phone, Send, X } from 'lucide-react';
import { ChatMessage, Provider } from '../types';

interface ContactModalProps {
  provider: Provider | null;
  messages: ChatMessage[];
  onClose: () => void;
  onSendMessage: (providerId: string, text: string) => void;
  onBookFromContact: (provider: Provider) => void;
}

const QUICK_PROMPTS = [
  'Are you available for a visit today?',
  'Can I share a quick description of the issue?',
  'Does the rate card include basic spare washers/tape?',
];

export function ContactModal({
  provider,
  messages,
  onClose,
  onSendMessage,
  onBookFromContact,
}: ContactModalProps) {
  const [draft, setDraft] = useState('');
  const [copied, setCopied] = useState(false);

  if (!provider) return null;

  const handleCopyPhone = async () => {
    try {
      await navigator.clipboard.writeText(provider.phone);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    } catch {
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const trimmed = draft.trim();
    if (!trimmed) return;
    onSendMessage(provider.id, trimmed);
    setDraft('');
  };

  return (
    <div
      className="fixed inset-0 z-50 flex items-center justify-center bg-slate-900/50 backdrop-blur-[2px] p-4 sm:p-6"
      role="dialog"
      aria-modal="true"
      aria-labelledby="contact-modal-title"
    >
      <div className="bg-white border border-slate-200 rounded-xl w-full max-w-lg max-h-[88vh] flex flex-col overflow-hidden shadow-xl">
        {/* Header */}
        <div className="flex items-center justify-between gap-4 px-6 py-4 border-b border-slate-200">
          <div>
            <p className="text-xs font-medium text-[#1D4ED8]">
              {provider.category} · {provider.area}
            </p>
            <h2
              id="contact-modal-title"
              className="font-display text-lg font-bold text-slate-900"
            >
              Contact {provider.name}
            </h2>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close contact dialog"
            className="w-10 h-10 inline-flex items-center justify-center rounded-lg border border-slate-200 text-slate-600 hover:bg-slate-50 cursor-pointer"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        {/* Direct Phone Bar */}
        <div className="px-6 py-3 bg-[#F8FAFC] border-b border-slate-200 flex items-center justify-between gap-3">
          <div className="flex items-center gap-2.5 text-sm">
            <Phone className="w-4 h-4 text-[#1D4ED8]" />
            <span className="font-mono font-medium text-slate-900 tabular-nums">
              {provider.phone}
            </span>
          </div>
          <button
            type="button"
            onClick={handleCopyPhone}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 text-xs font-medium text-slate-700 bg-white border border-slate-200 hover:border-slate-300 rounded-lg cursor-pointer"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-700" />
                <span>Copied</span>
              </>
            ) : (
              <>
                <Copy className="w-3.5 h-3.5" />
                <span>Copy Number</span>
              </>
            )}
          </button>
        </div>

        {/* Message Thread */}
        <div className="flex-1 overflow-y-auto p-6 space-y-4 min-h-[220px]">
          {messages.length === 0 ? (
            <div className="text-center py-6 space-y-3">
              <p className="text-sm text-slate-600">
                Send a message to {provider.name}. Typical response time:{' '}
                <span className="font-semibold text-slate-900">
                  {provider.responseTime.toLowerCase()}
                </span>
                .
              </p>
              <div className="flex flex-wrap justify-center gap-2">
                {QUICK_PROMPTS.map((prompt) => (
                  <button
                    key={prompt}
                    type="button"
                    onClick={() => onSendMessage(provider.id, prompt)}
                    className="px-3 py-1.5 text-xs text-slate-700 bg-slate-100 hover:bg-slate-200 rounded-lg transition-colors cursor-pointer"
                  >
                    {prompt}
                  </button>
                ))}
              </div>
            </div>
          ) : (
            messages.map((msg) => (
              <div
                key={msg.id}
                className={`flex flex-col ${
                  msg.sender === 'user' ? 'items-end' : 'items-start'
                }`}
              >
                <div
                  className={`max-w-[82%] px-4 py-2.5 rounded-xl text-sm leading-relaxed ${
                    msg.sender === 'user'
                      ? 'bg-[#1D4ED8] text-white'
                      : 'bg-slate-100 text-slate-900 border border-slate-200'
                  }`}
                >
                  {msg.text}
                </div>
                <span className="mt-1 text-[11px] text-slate-400 tabular-nums">
                  {msg.sender === 'user' ? 'You' : provider.name} · {msg.timestamp}
                </span>
              </div>
            ))
          )}
        </div>

        {/* Message Composer */}
        <div className="p-4 border-t border-slate-200 bg-white space-y-3">
          <form onSubmit={handleSubmit} className="flex items-center gap-2">
            <input
              type="text"
              value={draft}
              onChange={(e) => setDraft(e.target.value)}
              placeholder={`Message ${provider.name.split(' ')[0]}...`}
              aria-label="Write a message to professional"
              className="flex-1 px-3.5 py-2.5 text-sm border border-slate-300 rounded-lg focus:outline-none focus:border-[#1D4ED8]"
            />
            <button
              type="submit"
              disabled={!draft.trim()}
              aria-label="Send message"
              className="inline-flex items-center justify-center w-11 h-10 text-white bg-[#1D4ED8] hover:bg-[#1E40AF] disabled:bg-slate-300 rounded-lg transition-colors cursor-pointer"
            >
              <Send className="w-4 h-4" />
            </button>
          </form>
          <div className="flex justify-between items-center text-xs text-slate-500">
            <span>Prefer locking a time slot directly?</span>
            <button
              type="button"
              onClick={() => {
                onClose();
                onBookFromContact(provider);
              }}
              className="font-semibold text-[#1D4ED8] hover:underline cursor-pointer"
            >
              Book Appointment →
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
