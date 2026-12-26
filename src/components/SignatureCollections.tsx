import { ArrowRight } from 'lucide-react';
import { SIGNATURE_COLLECTIONS, type LookbookCategory } from '../data/showroomData';

interface SignatureCollectionsProps {
  onSelectCollection: (category: LookbookCategory) => void;
}

export function SignatureCollections({ onSelectCollection }: SignatureCollectionsProps) {
  return (
    <section id="collections" className="py-20 sm:py-28">
      <div className="mx-auto max-w-7xl px-4 sm:px-6">
        <div className="mb-14 flex flex-col justify-between gap-4 border-b border-[#e8dfd6] pb-7 sm:flex-row sm:items-end">
          <div>
            <div className="flex items-center gap-3">
              <span className="h-[1px] w-6 bg-[#c9a24d]" />
              <p className="text-[10px] font-semibold uppercase tracking-[0.3em] text-[#6b1e23]">
                Curated Worlds
              </p>
            </div>
            <h2 className="mt-3 font-serif text-3xl font-normal text-[#2c0f12] sm:text-4xl lg:text-[42px]">
              Signature <span className="font-poetic text-[#6b1e23]">Collections</span>
            </h2>
          </div>
          <p className="max-w-sm text-xs leading-relaxed text-[#3a2a2c]/75 sm:text-sm">
            Three distinct expressions of Indian luxury—each piece individually inspected,
            hallmarked, and presented in our private Delhi NCR salon.
          </p>
        </div>

        {/* Staggered Editorial Magazine Layout */}
        <div className="grid grid-cols-1 items-start gap-8 md:grid-cols-3 lg:gap-10">
          {SIGNATURE_COLLECTIONS.map((col, idx) => (
            <a
              key={col.id}
              href="#lookbook"
              onClick={() => onSelectCollection(col.targetCategory)}
              className={`group relative block overflow-hidden ${
                idx === 1 ? 'md:mt-10' : ''
              }`}
            >
              <div className="relative aspect-[3/4] overflow-hidden bg-[#2c0f12]">
                <img
                  src={col.image}
                  alt={col.title}
                  loading="lazy"
                  className="h-full w-full object-cover transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                {/* Delicate Inner Gold Hairline Frame */}
                <div
                  aria-hidden="true"
                  className="pointer-events-none absolute inset-3 border border-[#c9a24d]/30 transition-colors duration-500 group-hover:border-[#e5c77a]/70"
                />
                <div
                  aria-hidden="true"
                  className="absolute inset-0 bg-gradient-to-t from-[#2c0f12] via-[#2c0f12]/75 to-transparent"
                />

                <div className="absolute inset-x-0 bottom-0 p-7">
                  <span className="text-[10px] font-semibold uppercase tracking-[0.26em] text-[#e5c77a]">
                    0{idx + 1} / {col.subtitle}
                  </span>
                  <h3 className="mt-2 font-serif text-2xl font-normal text-[#faf7f2] sm:text-[28px]">
                    {col.title}
                  </h3>
                  <p className="mt-2 line-clamp-2 text-xs leading-relaxed text-[#faf7f2]/75">
                    {col.description}
                  </p>
                  <div className="mt-5 inline-flex items-center gap-2 border-b border-[#c9a24d]/60 pb-1 text-[11px] font-semibold uppercase tracking-[0.2em] text-[#e5c77a] transition-colors group-hover:border-[#e5c77a]">
                    <span>Explore</span>
                    <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
                  </div>
                </div>
              </div>
            </a>
          ))}
        </div>
      </div>
    </section>
  );
}
