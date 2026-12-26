import { Calendar, MessageCircle, ShieldCheck, X } from 'lucide-react';
import { useEffect } from 'react';
import { BRAND_INFO, getWhatsAppUrl, type LookbookPiece } from '../data/showroomData';

interface PieceInquiryModalProps {
  piece: LookbookPiece | null;
  onClose: () => void;
  onReserveInStore: (piece: LookbookPiece) => void;
}

export function PieceInquiryModal({
  piece,
  onClose,
  onReserveInStore,
}: PieceInquiryModalProps) {
  useEffect(() => {
    if (!piece) return;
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
  }, [piece, onClose]);

  if (!piece) return null;

  const whatsappInquiryUrl = getWhatsAppUrl(
    `Hi, I'm interested in ${piece.name} (${piece.purityBadge}, ${piece.netWeight}) from your ${BRAND_INFO.name} online showroom. Could you share availability for viewing at your Delhi NCR showroom?`
  );

  return (
    <div
      role="dialog"
      aria-modal="true"
      aria-labelledby="piece-modal-title"
      className="fixed inset-0 z-50 flex items-center justify-center bg-[#2c0f12]/80 p-4 backdrop-blur-sm"
      onClick={onClose}
    >
      <div
        className="relative grid w-full max-w-3xl grid-cols-1 overflow-hidden rounded-[2px] border border-[#c9a24d]/40 bg-[#faf7f2] shadow-2xl md:grid-cols-2"
        onClick={(e) => e.stopPropagation()}
      >
        <button
          type="button"
          onClick={onClose}
          aria-label="Close piece details"
          className="absolute right-3 top-3 z-10 flex h-8 w-8 items-center justify-center rounded-[4px] border border-[#e8dfd6] bg-white/90 text-[#2c0f12] transition-colors hover:border-[#c9a24d] hover:text-[#6b1e23] cursor-pointer"
        >
          <X className="h-4 w-4" />
        </button>

        {/* Left: Close-up Photo */}
        <div className="aspect-square bg-white md:aspect-auto md:h-full">
          <img
            src={piece.image}
            alt={piece.name}
            className="h-full w-full object-cover"
          />
        </div>

        {/* Right: Specs & Showroom Actions */}
        <div className="flex flex-col justify-between p-6 sm:p-8">
          <div>
            <span className="inline-block rounded-[2px] bg-[#a64c61]/12 px-2.5 py-1 text-[10px] font-semibold uppercase tracking-[0.16em] text-[#a64c61]">
              {piece.purityBadge}
            </span>

            <h3
              id="piece-modal-title"
              className="mt-3 font-serif text-2xl font-medium leading-snug text-[#2c0f12]"
            >
              {piece.name}
            </h3>

            <p className="mt-3 text-xs leading-relaxed text-[#3a2a2c]/85">
              {piece.craftsmanshipNote}
            </p>

            <dl className="mt-6 space-y-3 border-y border-[#e8dfd6] py-4 text-xs">
              <div className="flex justify-between gap-4">
                <dt className="font-medium text-[#3a2a2c]/70">Purity &amp; Material</dt>
                <dd className="text-right font-semibold text-[#2c0f12]">{piece.puritySpec}</dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-medium text-[#3a2a2c]/70">Est. Weight</dt>
                <dd className="tabular-nums-spec text-right font-semibold text-[#2c0f12]">
                  {piece.netWeight}
                </dd>
              </div>
              <div className="flex justify-between gap-4">
                <dt className="font-medium text-[#3a2a2c]/70">Certification</dt>
                <dd className="inline-flex items-center gap-1 text-right font-semibold text-[#6b1e23]">
                  <ShieldCheck className="h-3.5 w-3.5 text-[#c9a24d]" />
                  {piece.certification}
                </dd>
              </div>
            </dl>
          </div>

          <div className="mt-6 flex flex-col gap-3">
            <a
              href={whatsappInquiryUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] bg-[#c9a24d] px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a]"
            >
              <MessageCircle className="h-4 w-4" />
              <span>Inquire on WhatsApp</span>
            </a>

            <button
              type="button"
              onClick={() => onReserveInStore(piece)}
              className="inline-flex w-full items-center justify-center gap-2 rounded-[4px] border border-[#2c0f12] bg-white px-4 py-3 text-xs font-semibold uppercase tracking-[0.14em] text-[#2c0f12] transition-colors hover:bg-[#2c0f12] hover:text-[#faf7f2] cursor-pointer"
            >
              <Calendar className="h-4 w-4" />
              <span>Reserve for In-Store Viewing</span>
            </button>
          </div>
        </div>
      </div>
    </div>
  );
}
