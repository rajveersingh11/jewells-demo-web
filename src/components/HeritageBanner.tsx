interface HeritageBannerProps {
  onBookAppointment: () => void;
}

export function HeritageBanner({ onBookAppointment }: HeritageBannerProps) {
  return (
    <section id="heritage" className="bg-[#6b1e23] text-[#faf7f2]">
      <div className="mx-auto grid max-w-7xl grid-cols-1 lg:grid-cols-2">
        {/* Left: Story of Karigar Precision & Hallmark Purity */}
        <div className="flex flex-col justify-center px-6 py-16 sm:px-10 lg:px-16 lg:py-24">
          <div className="flex items-center gap-3">
            <span className="h-[1px] w-7 bg-[#e5c77a]" />
            <span className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#e5c77a]">
              The Atelier • Est. 1954
            </span>
          </div>

          <h2 className="mt-5 font-serif text-3xl font-normal leading-[1.14] text-[#faf7f2] sm:text-4xl lg:text-[44px]">
            Seven Decades of{' '}
            <span className="font-poetic text-[#e5c77a]">Karigar Mastery</span>
          </h2>

          <p className="mt-6 text-sm leading-relaxed text-[#faf7f2]/85 sm:text-base">
            Since 1954, Hiranya has preserved the dying arts of Bikaneri Meenakari,
            hand-beaten Nakshi, and uncut Syndicate Polki setting. Every heirloom begins
            as a hand-painted gouache sketch before our master karigars spend hundreds of
            hours shaping 22K gold by hand.
          </p>

          <p className="mt-4 text-sm leading-relaxed text-[#faf7f2]/75 sm:text-base">
            We pair ancestral artistry with modern transparency—every gold ornament
            carries a verifiable BIS HUID laser mark, and every natural diamond is
            independently graded by IGI or SGL.
          </p>

          <div className="mt-10 grid grid-cols-3 gap-6 border-t border-[#c9a24d]/30 pt-8">
            <div>
              <p className="tabular-nums-spec font-serif text-3xl font-normal text-[#e5c77a]">
                70+
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#faf7f2]/70">
                Years of Legacy
              </p>
            </div>
            <div>
              <p className="tabular-nums-spec font-serif text-3xl font-normal text-[#e5c77a]">
                100%
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#faf7f2]/70">
                HUID Hallmarked
              </p>
            </div>
            <div>
              <p className="tabular-nums-spec font-serif text-3xl font-normal text-[#e5c77a]">
                45+
              </p>
              <p className="mt-1 text-[10px] uppercase tracking-[0.22em] text-[#faf7f2]/70">
                Master Karigars
              </p>
            </div>
          </div>

          <div className="mt-10">
            <button
              type="button"
              onClick={onBookAppointment}
              className="inline-flex items-center rounded-[2px] border border-[#e5c77a]/80 bg-transparent px-7 py-3.5 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e5c77a] transition-colors hover:bg-[#c9a24d] hover:text-[#2c0f12] cursor-pointer"
            >
              Experience Our Atelier
            </button>
          </div>
        </div>

        {/* Right: Macro Craftsmanship Photography with Inset Architectural Frame */}
        <div className="relative min-h-[400px] overflow-hidden bg-[#2c0f12] lg:min-h-full">
          <img
            src={`${import.meta.env.BASE_URL}images/craftsmanship-karigar.jpg`}
            alt="Master Indian karigar setting kundan into 22K gold filigree"
            loading="lazy"
            className="h-full w-full object-cover transition-transform duration-700 hover:scale-[1.03]"
          />
          <div
            aria-hidden="true"
            className="pointer-events-none absolute inset-4 border border-[#e5c77a]/25 lg:inset-6"
          />
        </div>
      </div>
    </section>
  );
}
