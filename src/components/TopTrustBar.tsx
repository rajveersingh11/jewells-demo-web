import { ChevronDown, ShieldCheck } from 'lucide-react';
import { useEffect, useRef, useState } from 'react';
import { LIVE_METAL_RATES } from '../data/showroomData';

interface TopTrustBarProps {
  onOpenHuidGuide: () => void;
}

export function TopTrustBar({ onOpenHuidGuide }: TopTrustBarProps) {
  const [isOpen, setIsOpen] = useState(false);
  const dropdownRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    function handleClickOutside(event: MouseEvent) {
      if (dropdownRef.current && !dropdownRef.current.contains(event.target as Node)) {
        setIsOpen(false);
      }
    }
    document.addEventListener('mousedown', handleClickOutside);
    return () => document.removeEventListener('mousedown', handleClickOutside);
  }, []);

  return (
    <div className="relative z-50 bg-[#2c0f12] text-[#e5c77a] border-b border-[#c9a24d]/20">
      <div className="mx-auto flex max-w-7xl flex-wrap items-center justify-between gap-2 px-4 py-2 text-[11px] sm:px-6 sm:text-xs tracking-wide">
        <button
          type="button"
          onClick={onOpenHuidGuide}
          className="flex items-center gap-2 text-left transition-colors hover:text-[#faf7f2] cursor-pointer"
        >
          <ShieldCheck className="h-3.5 w-3.5 shrink-0 text-[#c9a24d]" />
          <span className="font-medium">
            BIS Hallmarked Gold <span className="mx-1.5 text-[#c9a24d]/60">•</span> HUID Verified{' '}
            <span className="hidden sm:inline">
              <span className="mx-1.5 text-[#c9a24d]/60">•</span> IGI/SGL Certified Diamonds
            </span>
            <span className="ml-2 hidden underline decoration-[#c9a24d]/60 underline-offset-2 md:inline">
              Verify HUID
            </span>
          </span>
        </button>

        <div className="relative" ref={dropdownRef}>
          <button
            type="button"
            onClick={() => setIsOpen((prev) => !prev)}
            aria-expanded={isOpen}
            className="tabular-nums-spec inline-flex items-center gap-1.5 rounded-[4px] border border-[#c9a24d]/30 bg-[#2c0f12] px-2.5 py-1 text-[11px] sm:text-xs font-medium text-[#e5c77a] transition-colors hover:border-[#e5c77a] hover:bg-[#6b1e23]/40 cursor-pointer"
          >
            <span>Today&apos;s 22K Gold: ₹11,654/g</span>
            <ChevronDown
              className={`h-3.5 w-3.5 text-[#c9a24d] transition-transform duration-200 ${
                isOpen ? 'rotate-180' : ''
              }`}
            />
          </button>

          {isOpen && (
            <div className="absolute right-0 mt-2 w-72 rounded-[2px] border border-[#c9a24d]/40 bg-[#2c0f12] p-4 shadow-2xl">
              <div className="mb-2.5 flex items-center justify-between border-b border-[#c9a24d]/20 pb-2">
                <span className="font-serif text-sm font-semibold tracking-wide text-[#faf7f2]">
                  Delhi NCR Bullion Rates
                </span>
                <span className="text-[10px] uppercase tracking-widest text-[#c9a24d]">
                  Live Desk
                </span>
              </div>
              <ul className="space-y-2.5">
                {LIVE_METAL_RATES.map((rate) => (
                  <li
                    key={rate.label}
                    className="flex items-center justify-between border-b border-[#c9a24d]/10 pb-2 last:border-none last:pb-0"
                  >
                    <div>
                      <p className="text-xs font-medium text-[#faf7f2]">{rate.label}</p>
                      <p className="text-[10px] text-[#e5c77a]/75">{rate.purity}</p>
                    </div>
                    <span className="tabular-nums-spec text-xs font-semibold text-[#e5c77a]">
                      {rate.ratePerGram}
                    </span>
                  </li>
                ))}
              </ul>
              <p className="mt-3 text-[10px] leading-relaxed text-[#faf7f2]/65">
                *Indicative showroom rates excluding making charges &amp; GST. Confirmed at billing.
              </p>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
