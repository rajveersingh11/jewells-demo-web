import { Calendar, LayoutGrid, MessageCircle } from 'lucide-react';
import { BRAND_INFO, getWhatsAppUrl } from '../data/showroomData';

interface MobileBottomBarProps {
  onBookVisit: () => void;
}

export function MobileBottomBar({ onBookVisit }: MobileBottomBarProps) {
  const whatsappLink = getWhatsAppUrl(
    `Namaste ${BRAND_INFO.name} Delhi NCR, I would like to connect with your showroom.`
  );

  return (
    <div className="fixed inset-x-0 bottom-0 z-40 border-t border-[#c9a24d]/40 bg-[#2c0f12] px-2 py-2 text-[#faf7f2] shadow-2xl md:hidden">
      <div className="grid grid-cols-3 gap-2">
        <a
          href="#lookbook"
          className="flex flex-col items-center justify-center gap-1 rounded-[4px] py-1.5 text-[11px] font-medium text-[#faf7f2] hover:text-[#e5c77a]"
        >
          <LayoutGrid className="h-4 w-4 text-[#c9a24d]" />
          <span>Collections</span>
        </a>

        <a
          href={whatsappLink}
          target="_blank"
          rel="noopener noreferrer"
          className="flex flex-col items-center justify-center gap-1 rounded-[4px] py-1.5 text-[11px] font-medium text-[#faf7f2] hover:text-[#e5c77a]"
        >
          <MessageCircle className="h-4 w-4 text-[#c9a24d]" />
          <span>Call / WhatsApp</span>
        </a>

        <button
          type="button"
          onClick={onBookVisit}
          className="flex flex-col items-center justify-center gap-1 rounded-[4px] bg-[#c9a24d] py-1.5 text-[11px] font-semibold text-[#2c0f12]"
        >
          <Calendar className="h-4 w-4" />
          <span>Book Visit</span>
        </button>
      </div>
    </div>
  );
}
