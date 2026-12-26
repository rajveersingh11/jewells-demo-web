import {
  LOOKBOOK_CATEGORIES,
  LOOKBOOK_PIECES,
  type LookbookCategory,
  type LookbookPiece,
} from '../data/showroomData';

interface LookbookGalleryProps {
  activeCategory: LookbookCategory;
  onCategoryChange: (category: LookbookCategory) => void;
  onInspectPiece: (piece: LookbookPiece) => void;
}

export function LookbookGallery({
  activeCategory,
  onCategoryChange,
  onInspectPiece,
}: LookbookGalleryProps) {
  const filteredPieces =
    activeCategory === 'All'
      ? LOOKBOOK_PIECES
      : LOOKBOOK_PIECES.filter((piece) => piece.category === activeCategory);

  const getCount = (cat: LookbookCategory) =>
    cat === 'All'
      ? LOOKBOOK_PIECES.length
      : LOOKBOOK_PIECES.filter((p) => p.category === cat).length;

  return (
    <section id="lookbook" className="border-t border-[#e8dfd6] py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mx-auto max-w-2xl text-center">
          <p className="text-[10px] font-semibold uppercase tracking-[0.32em] text-[#6b1e23]">
            Digital Lookbook
          </p>
          <h2 className="mt-3 font-serif text-3xl font-normal text-[#2c0f12] sm:text-4xl lg:text-[42px]">
            Curated Showroom <span className="font-poetic text-[#6b1e23]">Creations</span>
          </h2>
          <p className="mt-3 text-xs leading-relaxed text-[#3a2a2c]/75 sm:text-sm">
            Select any creation to inspect purity specifications, estimated weight, and
            reserve it for an in-person trial or live video viewing.
          </p>
        </div>

        {/* Typographic Editorial Filter Tabs */}
        <div
          role="tablist"
          aria-label="Jewellery categories"
          className="mt-12 flex flex-wrap items-center justify-center gap-x-7 gap-y-3 border-b border-[#e8dfd6] pb-4"
        >
          {LOOKBOOK_CATEGORIES.map((category) => {
            const isActive = activeCategory === category;
            return (
              <button
                key={category}
                role="tab"
                aria-selected={isActive}
                type="button"
                onClick={() => onCategoryChange(category)}
                className={`relative pb-1 text-xs uppercase tracking-[0.18em] transition-colors cursor-pointer ${
                  isActive
                    ? 'font-semibold text-[#6b1e23] after:absolute after:-bottom-[17px] after:left-0 after:h-[2px] after:w-full after:bg-[#c9a24d]'
                    : 'font-medium text-[#3a2a2c]/70 hover:text-[#2c0f12]'
                }`}
              >
                {category}
                <sup className="tabular-nums-spec ml-1 text-[9px] text-[#a64c61]">
                  {getCount(category)}
                </sup>
              </button>
            );
          })}
        </div>

        {/* Balanced 3-Column Borderless Museum Gallery Plates */}
        <div className="mt-12 grid grid-cols-1 gap-x-8 gap-y-12 sm:grid-cols-2 lg:grid-cols-3">
          {filteredPieces.map((piece) => (
            <article
              key={piece.id}
              onClick={() => onInspectPiece(piece)}
              className="group flex flex-col cursor-pointer"
            >
              {/* Borderless Photo Plate */}
              <div className="relative aspect-square overflow-hidden bg-white">
                <img
                  src={piece.image}
                  alt={piece.name}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />

                {/* Subtle Bottom Veil on Hover */}
                <div className="absolute inset-0 flex items-end justify-center bg-gradient-to-t from-[#2c0f12]/65 via-transparent to-transparent p-5 opacity-0 transition-opacity duration-300 group-hover:opacity-100">
                  <span className="border-b border-[#e5c77a] pb-0.5 text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e5c77a]">
                    View Details
                  </span>
                </div>
              </div>

              {/* Understated Editorial Caption with Bottom Hairline */}
              <div className="flex flex-1 flex-col justify-between border-b border-[#e8dfd6] pt-4 pb-4 transition-colors group-hover:border-[#c9a24d]">
                <div>
                  <span className="text-[10px] font-semibold uppercase tracking-[0.2em] text-[#a64c61]">
                    {piece.purityBadge}
                  </span>
                  <h3 className="mt-1.5 font-serif text-lg font-normal leading-snug text-[#2c0f12] transition-colors group-hover:text-[#6b1e23]">
                    {piece.name}
                  </h3>
                </div>
                <span className="mt-2.5 inline-flex items-center gap-1 text-[10px] font-semibold uppercase tracking-[0.18em] text-[#6b1e23] sm:hidden">
                  View Specs →
                </span>
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
