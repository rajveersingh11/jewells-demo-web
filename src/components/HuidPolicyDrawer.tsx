import { CheckCircle2, RefreshCw, ShieldCheck, Smartphone, X } from 'lucide-react';
import { useEffect } from 'react';
import { BRAND_INFO, getWhatsAppUrl } from '../data/showroomData';

interface HuidPolicyDrawerProps {
  isOpen: boolean;
  onClose: () => void;
  onBookVisit: () => void;
}

export function HuidPolicyDrawer({
  isOpen,
  onClose,
  onBookVisit,
}: HuidPolicyDrawerProps) {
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

  const whatsappVerifyUrl = getWhatsAppUrl(
    `Namaste ${BRAND_INFO.name} Delhi NCR, I have a question regarding BIS HUID verification and your gold exchange policy.`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="huid-drawer-title"
      className="fixed inset-0 z-50 flex justify-end bg-[#2c0f12]/75 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative flex h-full w-full max-w-md flex-col justify-between overflow-y-auto border-l border-[#c9a24d]/40 bg-[#faf7f2] shadow-2xl"
        onClick={(e) => e.stopPropagation()}
      >
        <div>
          {/* Top Header */}
          <div className="flex items-center justify-between bg-[#2c0f12] px-6 py-5 text-[#faf7f2]">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.22em] text-[#e5c77a]">
                {BRAND_INFO.name} Purity Promise
              </p>
              <h3 id="huid-drawer-title" className="font-serif text-xl font-medium">
                HUID Verification &amp; Exchange
              </h3>
            </div>
            <button
              type="button"
              onClick={onClose}
              aria-label="Close purity drawer"
              className="flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#c9a24d]/30 text-[#e5c77a] transition-colors hover:border-[#e5c77a] cursor-pointer"
            >
              <X className="h-4 w-4" />
            </button>
          </div>

          <div className="space-y-6 p-6">
            {/* Section 1: 3-Step HUID Verification */}
            <div className="rounded-[2px] border border-[#e8dfd6] bg-white p-5">
              <div className="flex items-center gap-2.5 text-[#6b1e23]">
                <ShieldCheck className="h-5 w-5 text-[#c9a24d]" />
                <h4 className="font-serif text-lg font-medium text-[#2c0f12]">
                  How to Verify Your HUID
                </h4>
              </div>
              <p className="mt-2 text-xs leading-relaxed text-[#3a2a2c]/80">
                Every Hiranya gold creation carries a 6-character alphanumeric{' '}
                <strong className="text-[#2c0f12]">Hallmark Unique ID (HUID)</strong>{' '}
                laser-etched onto the piece.
              </p>

              <ol className="mt-4 space-y-3 text-xs text-[#3a2a2c]">
                <li className="flex items-start gap-2.5">
                  <span className="tabular-nums-spec flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6b1e23] text-[10px] font-semibold text-[#faf7f2]">
                    1
                  </span>
                  <span>
                    Inspect the 3-mark stamp on your ornament: BIS Logo, Purity Grade
                    (e.g. <strong className="text-[#2c0f12]">22K916</strong>), and the
                    6-digit HUID code.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="tabular-nums-spec flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6b1e23] text-[10px] font-semibold text-[#faf7f2]">
                    2
                  </span>
                  <span>
                    Open the official <strong className="text-[#2c0f12]">BIS Care App</strong>{' '}
                    and select <em>Verify HUID</em>.
                  </span>
                </li>
                <li className="flex items-start gap-2.5">
                  <span className="tabular-nums-spec flex h-5 w-5 shrink-0 items-center justify-center rounded-full bg-[#6b1e23] text-[10px] font-semibold text-[#faf7f2]">
                    3
                  </span>
                  <span>
                    Confirm jeweller registration ({BRAND_INFO.name} Fine Jewellers),
                    article type, and hallmarking date in real time.
                  </span>
                </li>
              </ol>
            </div>

            {/* Section 2: Transparent Exchange Policy */}
            <div className="rounded-[2px] border border-[#e8dfd6] bg-white p-5">
              <div className="flex items-center gap-2.5 text-[#6b1e23]">
                <RefreshCw className="h-5 w-5 text-[#c9a24d]" />
                <h4 className="font-serif text-lg font-medium text-[#2c0f12]">
                  100% Transparent Exchange Policy
                </h4>
              </div>
              <ul className="mt-3 space-y-2.5 text-xs leading-relaxed text-[#3a2a2c]/85">
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c9a24d]" />
                  <span>
                    <strong className="text-[#2c0f12]">100% Prevailing Gold Value:</strong>{' '}
                    Upgrade Hiranya hallmarked gold jewellery at the full daily bullion
                    rate with zero melting deductions.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c9a24d]" />
                  <span>
                    <strong className="text-[#2c0f12]">Non-Hiranya Gold Welcome:</strong>{' '}
                    Tested non-destructively via Karatmeter in front of you at our Delhi
                    NCR showroom.
                  </span>
                </li>
                <li className="flex items-start gap-2">
                  <CheckCircle2 className="mt-0.5 h-3.5 w-3.5 shrink-0 text-[#c9a24d]" />
                  <span>
                    <strong className="text-[#2c0f12]">Certified Diamond Buyback:</strong>{' '}
                    IGI/SGL certified natural diamonds qualify for transparent lifetime
                    upgrade value.
                  </span>
                </li>
              </ul>
            </div>
          </div>
        </div>

        {/* Sticky Drawer Footer */}
        <div className="border-t border-[#e8dfd6] bg-white p-5 space-y-2.5">
          <button
            type="button"
            onClick={() => {
              onClose();
              onBookVisit();
            }}
            className="w-full rounded-[4px] bg-[#c9a24d] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a] cursor-pointer"
          >
            Book In-Store Karatmeter Check
          </button>
          <a
            href={whatsappVerifyUrl}
            target="_blank"
            rel="noopener noreferrer"
            className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] border border-[#2c0f12] bg-white px-4 py-2.5 text-xs font-semibold uppercase tracking-[0.14em] text-[#2c0f12] transition-colors hover:bg-[#2c0f12] hover:text-[#faf7f2]"
          >
            <Smartphone className="h-3.5 w-3.5" />
            <span>Ask Concierge on WhatsApp</span>
          </a>
        </div>
      </div>
    </div>
  );
}
