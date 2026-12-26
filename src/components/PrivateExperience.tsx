import { BRAND_INFO, getWhatsAppUrl } from '../data/showroomData';

interface PrivateExperienceProps {
  onBookVisit: (visitType: 'In-Store Visit' | 'WhatsApp Video Call') => void;
}

export function PrivateExperience({ onBookVisit }: PrivateExperienceProps) {
  const videoCallWhatsApp = getWhatsAppUrl(
    `Namaste ${BRAND_INFO.name} Delhi NCR, I would like to schedule a Live WhatsApp Video Viewing.`
  );

  return (
    <section className="bg-[#2c0f12] py-20 sm:py-28 text-[#faf7f2]">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#e5c77a]">
            Bespoke Concierge
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#faf7f2] sm:text-4xl lg:text-[42px]">
            Two Ways to{' '}
            <span className="font-poetic text-[#e5c77a]">Experience Hiranya</span>
          </h2>
        </div>

        {/* Full-Width Architectural 50/50 Split Divided by Hairline */}
        <div className="mt-14 grid grid-cols-1 divide-y divide-[#c9a24d]/25 border-y border-[#c9a24d]/25 lg:grid-cols-2 lg:divide-x lg:divide-y-0">
          {/* Left: Private Showroom Visit */}
          <div className="flex flex-col justify-between py-10 lg:py-14 lg:pr-14">
            <div>
              <span className="font-poetic text-2xl text-[#c9a24d]">01. In Person</span>
              <h3 className="mt-3 font-serif text-2xl font-normal text-[#faf7f2] sm:text-3xl">
                Book a Private Showroom Visit
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#faf7f2]/75">
                Reserve our private bridal lounge in South Extension II, Delhi NCR, for
                an unhurried viewing with a senior stylist, tailored lighting, valet
                service, and bespoke trousseau curation.
              </p>
            </div>

            <div className="mt-8">
              <button
                type="button"
                onClick={() => onBookVisit('In-Store Visit')}
                className="inline-flex items-center rounded-[2px] bg-[#c9a24d] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a] cursor-pointer"
              >
                Reserve Private Suite
              </button>
            </div>
          </div>

          {/* Right: Live WhatsApp Video Viewing */}
          <div className="flex flex-col justify-between py-10 lg:py-14 lg:pl-14">
            <div>
              <span className="font-poetic text-2xl text-[#c9a24d]">02. From Home</span>
              <h3 className="mt-3 font-serif text-2xl font-normal text-[#faf7f2] sm:text-3xl">
                Live WhatsApp Video Viewing
              </h3>
              <p className="mt-4 max-w-md text-sm leading-relaxed text-[#faf7f2]/75">
                Explore pieces closely in natural daylight over a high-definition
                WhatsApp video consultation—complete with real-time weight, drape, and
                certification walkthroughs before you visit.
              </p>
            </div>

            <div className="mt-8 flex flex-wrap items-center gap-4">
              <button
                type="button"
                onClick={() => onBookVisit('WhatsApp Video Call')}
                className="inline-flex items-center rounded-[2px] border border-[#c9a24d]/80 bg-transparent px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e5c77a] transition-colors hover:bg-[#c9a24d] hover:text-[#2c0f12] cursor-pointer"
              >
                Schedule Video Slot
              </button>
              <a
                href={videoCallWhatsApp}
                target="_blank"
                rel="noopener noreferrer"
                className="border-b border-[#e5c77a]/50 pb-1 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#e5c77a] transition-colors hover:border-[#e5c77a]"
              >
                Message on WhatsApp →
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
