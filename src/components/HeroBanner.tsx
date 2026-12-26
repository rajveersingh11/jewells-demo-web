import { ArrowRight } from 'lucide-react';

interface HeroBannerProps {
  onBookPrivateViewing: () => void;
}

export function HeroBanner({ onBookPrivateViewing }: HeroBannerProps) {
  return (
    <section className="relative overflow-hidden bg-[#2c0f12] text-[#faf7f2]">
      <div className="relative flex min-h-[560px] items-center sm:min-h-[640px] lg:min-h-[700px]">
        {/* Full-bleed Hero Photography */}
        <img
          src={`${import.meta.env.BASE_URL}images/hero-bridal.jpg`}
          alt="Hiranya bridal polki kundan necklace editorial portrait"
          className="absolute inset-0 h-full w-full object-cover object-center lg:object-right"
        />

        {/* Rich #2c0f12 Left Gradient Overlay */}
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-r from-[#2c0f12] via-[#2c0f12]/90 to-[#2c0f12]/20"
        />
        <div
          aria-hidden="true"
          className="absolute inset-0 bg-gradient-to-t from-[#2c0f12]/80 via-transparent to-[#2c0f12]/30 lg:hidden"
        />

        {/* Subtle Architectural Hairline Frame */}
        <div
          aria-hidden="true"
          className="pointer-events-none absolute inset-4 hidden border border-[#c9a24d]/20 lg:inset-6 lg:block"
        />

        {/* Editorial Content */}
        <div className="relative z-10 mx-auto w-full max-w-7xl px-6 py-20 sm:px-10 lg:py-28">
          <div className="max-w-xl">
            <div className="mb-6 flex items-center gap-3">
              <span className="h-[1px] w-8 bg-[#c9a24d]" />
              <span className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#e5c77a]">
                Established Heritage • Bespoke Craftsmanship
              </span>
            </div>

            <h1 className="font-serif text-4xl font-normal leading-[1.08] tracking-tight text-[#faf7f2] sm:text-5xl lg:text-[62px]">
              Heirlooms Crafted{' '}
              <span className="font-poetic block font-normal text-[#e5c77a]">
                for Generations
              </span>
            </h1>

            <p className="mt-6 max-w-md text-sm leading-relaxed text-[#faf7f2]/80 sm:text-base">
              Experience timeless 22K BIS hallmarked gold, natural IGI/SGL certified
              diamonds, and regal bridal artistry at our Delhi NCR flagship showroom.
            </p>

            <div className="mt-10 flex flex-wrap items-center gap-4">
              <a
                href="#collections"
                className="inline-flex items-center gap-3 rounded-[2px] bg-[#c9a24d] px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a]"
              >
                <span>Explore Collections</span>
                <ArrowRight className="h-3.5 w-3.5" />
              </a>

              <button
                type="button"
                onClick={onBookPrivateViewing}
                className="inline-flex items-center rounded-[2px] border border-[#c9a24d]/70 bg-transparent px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e5c77a] transition-colors hover:border-[#e5c77a] hover:bg-[#c9a24d]/10 cursor-pointer"
              >
                Book Private Viewing
              </button>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
