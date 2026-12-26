import { CheckCircle2, Clock, MessageCircle, X } from 'lucide-react';
import { useEffect, useState } from 'react';
import { BRAND_INFO, getWhatsAppUrl } from '../data/showroomData';

export interface AppointmentInitialState {
  visitType?: 'In-Store Visit' | 'WhatsApp Video Call';
  interestCategory?: string;
  pieceName?: string;
}

interface AppointmentModalProps {
  isOpen: boolean;
  initialState?: AppointmentInitialState;
  onClose: () => void;
}

const SHOWROOM_SLOTS = ['11:30 AM', '1:30 PM', '3:30 PM', '5:30 PM', '7:00 PM'] as const;

function getTodayDateString(): string {
  const now = new Date();
  const year = now.getFullYear();
  const month = String(now.getMonth() + 1).padStart(2, '0');
  const day = String(now.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function AppointmentModal({
  isOpen,
  initialState,
  onClose,
}: AppointmentModalProps) {
  const todayStr = getTodayDateString();
  const [name, setName] = useState('');
  const [phone, setPhone] = useState('');
  const [preferredDate, setPreferredDate] = useState(todayStr);
  const [preferredSlot, setPreferredSlot] = useState<string>(SHOWROOM_SLOTS[2]);
  const [visitType, setVisitType] = useState<'In-Store Visit' | 'WhatsApp Video Call'>(
    initialState?.visitType || 'In-Store Visit'
  );
  const [interestCategory, setInterestCategory] = useState(
    initialState?.interestCategory || 'Bridal'
  );
  const [submittedRef, setSubmittedRef] = useState<string | null>(null);

  useEffect(() => {
    if (isOpen) {
      setVisitType(initialState?.visitType || 'In-Store Visit');
      setInterestCategory(initialState?.interestCategory || 'Bridal');
      setPreferredDate(getTodayDateString());
      setPreferredSlot(SHOWROOM_SLOTS[2]);
      setSubmittedRef(null);
    }
  }, [isOpen, initialState]);

  useEffect(() => {
    if (!isOpen) return;
    const prevOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', handleKeyDown);
    return () => {
      document.body.style.overflow = prevOverflow;
      window.removeEventListener('keydown', handleKeyDown);
    };
  }, [isOpen, onClose]);

  if (!isOpen) return null;

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    const randomCode = Math.floor(1000 + Math.random() * 9000);
    setSubmittedRef(`HIR-${randomCode}`);
  };

  const whatsappConfirmUrl = getWhatsAppUrl(
    `Namaste ${BRAND_INFO.name} Delhi NCR! My appointment request (${submittedRef}) is confirmed for ${preferredDate} at ${preferredSlot} (${visitType} — ${interestCategory}). Name: ${name}, Phone: ${phone}${
      initialState?.pieceName ? `, Piece: ${initialState.pieceName}` : ''
    }.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="appointment-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c0f12]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative max-h-[92vh] w-full max-w-lg overflow-y-auto rounded-[2px] border border-[#c9a24d]/50 bg-[#faf7f2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        {/* Header Strip */}
        <div className="flex items-center justify-between bg-[#2c0f12] px-6 py-4 text-[#faf7f2]">
          <div>
            <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e5c77a]">
              {BRAND_INFO.name} Concierge • {BRAND_INFO.city}
            </p>
            <h3 id="appointment-modal-title" className="font-serif text-xl font-medium">
              Book Private Appointment
            </h3>
          </div>
          <button
            type="button"
            onClick={onClose}
            aria-label="Close appointment modal"
            className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#c9a24d]/30 text-[#e5c77a] transition-colors hover:border-[#e5c77a] cursor-pointer"
          >
            <X className="h-4 w-4" />
          </button>
        </div>

        {submittedRef ? (
          <div className="p-7 text-center sm:p-8">
            <div className="mx-auto flex h-12 w-12 items-center justify-center rounded-full bg-[#6b1e23]/10 text-[#6b1e23]">
              <CheckCircle2 className="h-7 w-7" />
            </div>
            <h4 className="mt-4 font-serif text-2xl font-medium text-[#2c0f12]">
              Reservation Confirmed
            </h4>
            <p className="mt-2 text-xs text-[#3a2a2c]/80">
              Thank you, <span className="font-semibold text-[#2c0f12]">{name}</span>. Your{' '}
              <span className="font-semibold text-[#6b1e23]">{visitType}</span> request has
              been registered with our Delhi NCR showroom concierge.
            </p>

            <div className="mt-6 rounded-[2px] border border-[#e8dfd6] bg-white p-4 text-left text-xs space-y-2">
              <div className="flex justify-between">
                <span className="text-[#3a2a2c]/70">Reference ID</span>
                <span className="tabular-nums-spec font-semibold text-[#6b1e23]">
                  {submittedRef}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#3a2a2c]/70">Preferred Slot</span>
                <span className="tabular-nums-spec font-semibold text-[#2c0f12]">
                  {preferredDate} • {preferredSlot}
                </span>
              </div>
              <div className="flex justify-between">
                <span className="text-[#3a2a2c]/70">Interest</span>
                <span className="font-semibold text-[#2c0f12]">{interestCategory}</span>
              </div>
              {initialState?.pieceName && (
                <div className="flex justify-between gap-4">
                  <span className="text-[#3a2a2c]/70">Reserved Piece</span>
                  <span className="text-right font-semibold text-[#2c0f12]">
                    {initialState.pieceName}
                  </span>
                </div>
              )}
              <div className="flex justify-between">
                <span className="text-[#3a2a2c]/70">Showroom Helpline</span>
                <span className="tabular-nums-spec font-semibold text-[#2c0f12]">
                  {BRAND_INFO.phoneDisplay}
                </span>
              </div>
            </div>

            <div className="mt-6 flex flex-col gap-2.5">
              <a
                href={whatsappConfirmUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#c9a24d] px-5 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a]"
              >
                <MessageCircle className="h-4 w-4" />
                <span>Send Confirmation on WhatsApp</span>
              </a>

              <button
                type="button"
                onClick={onClose}
                className="w-full rounded-[4px] border border-[#2c0f12] bg-white px-5 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2c0f12] transition-colors hover:bg-[#2c0f12] hover:text-[#faf7f2] cursor-pointer"
              >
                Return to Showroom
              </button>
            </div>
          </div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-4 p-6 sm:p-7">
            {initialState?.pieceName && (
              <div className="rounded-[2px] border border-[#c9a24d]/50 bg-white px-3.5 py-2.5 text-xs text-[#3a2a2c]">
                Reserving viewing for:{' '}
                <strong className="font-semibold text-[#6b1e23]">
                  {initialState.pieceName}
                </strong>
              </div>
            )}

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3a2a2c]/80">
                Full Name
              </label>
              <input
                type="text"
                required
                value={name}
                onChange={(e) => setName(e.target.value)}
                placeholder="e.g., Ananya Malhotra"
                className="mt-1.5 w-full rounded-[4px] border border-[#e8dfd6] bg-white px-3.5 py-2.5 text-sm text-[#2c0f12] outline-none focus:border-[#c9a24d]"
              />
            </div>

            <div className="grid grid-cols-1 gap-4 sm:grid-cols-2">
              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#3a2a2c]/80">
                  Phone / WhatsApp
                </label>
                <input
                  type="tel"
                  required
                  value={phone}
                  onChange={(e) => setPhone(e.target.value)}
                  placeholder="+91 98XXX XXXXX"
                  className="tabular-nums-spec mt-1.5 w-full rounded-[4px] border border-[#e8dfd6] bg-white px-3.5 py-2.5 text-sm text-[#2c0f12] outline-none focus:border-[#c9a24d]"
                />
              </div>

              <div>
                <label className="block text-xs font-semibold uppercase tracking-wider text-[#3a2a2c]/80">
                  Preferred Date
                </label>
                <input
                  type="date"
                  required
                  min={todayStr}
                  value={preferredDate}
                  onChange={(e) => setPreferredDate(e.target.value)}
                  className="tabular-nums-spec mt-1.5 w-full rounded-[4px] border border-[#e8dfd6] bg-white px-3.5 py-2.5 text-sm text-[#2c0f12] outline-none focus:border-[#c9a24d]"
                />
              </div>
            </div>

            {/* Curated Delhi NCR Showroom Time Slots */}
            <div>
              <span className="inline-flex items-center gap-1.5 text-xs font-semibold uppercase tracking-wider text-[#3a2a2c]/80">
                <Clock className="h-3.5 w-3.5 text-[#c9a24d]" />
                Showroom Time Slot (11:00 AM – 8:30 PM)
              </span>
              <div className="mt-2 flex flex-wrap gap-2">
                {SHOWROOM_SLOTS.map((slot) => (
                  <button
                    key={slot}
                    type="button"
                    onClick={() => setPreferredSlot(slot)}
                    className={`tabular-nums-spec rounded-[4px] border px-3 py-1.5 text-xs font-medium transition-colors cursor-pointer ${
                      preferredSlot === slot
                        ? 'border-[#6b1e23] bg-[#6b1e23] text-[#faf7f2]'
                        : 'border-[#e8dfd6] bg-white text-[#3a2a2c] hover:border-[#c9a24d]'
                    }`}
                  >
                    {slot}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <span className="block text-xs font-semibold uppercase tracking-wider text-[#3a2a2c]/80">
                Visit Type
              </span>
              <div className="mt-1.5 grid grid-cols-2 gap-3">
                {(['In-Store Visit', 'WhatsApp Video Call'] as const).map((type) => (
                  <button
                    key={type}
                    type="button"
                    onClick={() => setVisitType(type)}
                    className={`rounded-[4px] border px-3 py-2.5 text-xs font-semibold transition-colors cursor-pointer ${
                      visitType === type
                        ? 'border-[#6b1e23] bg-[#6b1e23] text-[#faf7f2]'
                        : 'border-[#e8dfd6] bg-white text-[#3a2a2c] hover:border-[#c9a24d]'
                    }`}
                  >
                    {type}
                  </button>
                ))}
              </div>
            </div>

            <div>
              <label className="block text-xs font-semibold uppercase tracking-wider text-[#3a2a2c]/80">
                Interest Category
              </label>
              <select
                value={interestCategory}
                onChange={(e) => setInterestCategory(e.target.value)}
                className="mt-1.5 w-full rounded-[4px] border border-[#e8dfd6] bg-white px-3.5 py-2.5 text-sm text-[#2c0f12] outline-none focus:border-[#c9a24d]"
              >
                <option value="Bridal">Bridal Edit &amp; Trousseau</option>
                <option value="Gold">22K Heritage Gold</option>
                <option value="Diamond">Certified Natural Diamonds</option>
                <option value="Silver">925 Silver Idols &amp; Ceremonial</option>
                <option value="Savings Plan">Monthly Gold Savings Plan (10+1 / 11+1)</option>
              </select>
            </div>

            <button
              type="submit"
              className="mt-2 w-full rounded-[4px] bg-[#c9a24d] px-5 py-3 text-xs font-semibold uppercase tracking-[0.16em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a] cursor-pointer"
            >
              Confirm Showroom Appointment
            </button>
          </form>
        )}
      </div>
    </div>
  );
}
