import { Clock, ExternalLink, MapPin, Phone } from 'lucide-react';
import { BRAND_INFO } from '../data/showroomData';
import { HiranyaCrest } from './Header';

interface ShowroomLocatorProps {
  onBookVisit: () => void;
}

export function ShowroomLocator({ onBookVisit }: ShowroomLocatorProps) {
  return (
    <section id="showroom" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-12 flex flex-col justify-between gap-4 border-b border-[#e8dfd6] pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#c9a24d]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#6b1e23]">
                Flagship Salon
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#2c0f12] sm:text-4xl lg:text-[42px]">
              Visit Our Delhi NCR{' '}
              <span className="font-poetic text-[#6b1e23]">Showroom</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#3a2a2c]/75 sm:text-sm">
            Step into our South Extension flagship for private bridal trials, diamond
            inspections, and bespoke heirloom consultations.
          </p>
        </div>

        <div className="grid grid-cols-1 gap-8 lg:grid-cols-12">
          {/* Left: Architectural Salon Card (No Duplicated Photo) */}
          <div className="lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-[2px] border border-[#e8dfd6] bg-white">
            {/* Architectural Royal Wine Header */}
            <div className="relative bg-[#2c0f12] px-7 py-10 text-[#faf7f2] sm:px-9">
              <div
                aria-hidden="true"
                className="pointer-events-none absolute inset-3 border border-[#c9a24d]/25"
              />
              <div className="relative z-10 flex items-start justify-between gap-4">
                <div>
                  <p className="text-[10px] font-semibold uppercase tracking-[0.28em] text-[#e5c77a]">
                    Private Bridal &amp; Heirloom Salon
                  </p>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#faf7f2] sm:text-3xl">
                    {BRAND_INFO.name} Flagship
                  </h3>
                  <p className="font-poetic mt-0.5 text-lg text-[#e5c77a]/90">
                    South Extension Part II, New Delhi
                  </p>
                </div>
                <HiranyaCrest className="h-10 w-10 shrink-0 text-[#c9a24d]" />
              </div>
            </div>

            <div className="flex flex-1 flex-col justify-between p-7 sm:p-9">
              <div className="space-y-4 text-sm text-[#3a2a2c]">
                <div className="flex items-start gap-3.5 border-b border-[#e8dfd6]/70 pb-4">
                  <MapPin className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a24d]" />
                  <span>{BRAND_INFO.address}</span>
                </div>
                <div className="flex items-start gap-3.5 border-b border-[#e8dfd6]/70 pb-4">
                  <Clock className="mt-0.5 h-4 w-4 shrink-0 text-[#c9a24d]" />
                  <span>{BRAND_INFO.hours}</span>
                </div>
                <div className="flex items-center gap-3.5">
                  <Phone className="h-4 w-4 shrink-0 text-[#c9a24d]" />
                  <a
                    href={BRAND_INFO.phoneHref}
                    className="tabular-nums-spec font-medium text-[#2c0f12] hover:text-[#6b1e23]"
                  >
                    {BRAND_INFO.phoneDisplay}
                  </a>
                </div>
              </div>

              <div className="mt-8 flex flex-wrap gap-3">
                <a
                  href={BRAND_INFO.directionsUrl}
                  target="_blank"
                  rel="noopener noreferrer"
                  className="inline-flex items-center gap-2 rounded-[2px] border border-[#2c0f12] bg-white px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2c0f12] transition-colors hover:bg-[#2c0f12] hover:text-[#faf7f2]"
                >
                  <span>Get Directions</span>
                  <ExternalLink className="h-3.5 w-3.5" />
                </a>
                <button
                  type="button"
                  onClick={onBookVisit}
                  className="inline-flex items-center rounded-[2px] bg-[#c9a24d] px-6 py-3 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a] cursor-pointer"
                >
                  Book Walk-In Slot
                </button>
              </div>
            </div>
          </div>

          {/* Right: Embedded Interactive Google Map */}
          <div className="lg:col-span-6 flex flex-col justify-between overflow-hidden rounded-[2px] border border-[#e8dfd6] bg-white p-6 sm:p-8">
            <div>
              <p className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#6b1e23]">
                Showroom Map
              </p>
              <h4 className="mt-1 font-serif text-xl font-normal text-[#2c0f12]">
                South Extension Part II, New Delhi
              </h4>
            </div>

            <div className="relative my-5 flex-1 min-h-[290px] overflow-hidden rounded-[2px] border border-[#e8dfd6] bg-[#faf7f2]">
              <iframe
                title="Hiranya Flagship Showroom — South Extension Part II, New Delhi"
                src="https://www.google.com/maps?q=South+Extension+Part+II,+New+Delhi&output=embed"
                loading="lazy"
                referrerPolicy="no-referrer-when-downgrade"
                className="h-full min-h-[290px] w-full border-0"
              />
            </div>

            <div className="flex items-center justify-between border-t border-[#e8dfd6] pt-4 text-xs text-[#3a2a2c]/75">
              <span>Complimentary Valet • Near South Extension Metro Gate 2</span>
              <a
                href={BRAND_INFO.directionsUrl}
                target="_blank"
                rel="noopener noreferrer"
                className="font-semibold text-[#6b1e23] hover:text-[#c9a24d]"
              >
                Open in Maps →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
