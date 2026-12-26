import { Menu, MessageCircle, X } from 'lucide-react';
import { useState } from 'react';
import { BRAND_INFO, getWhatsAppUrl, type LookbookCategory } from '../data/showroomData';

interface HeaderProps {
  onBookAppointment: (category?: string) => void;
  onSelectCategory: (category: LookbookCategory) => void;
}

export function HiranyaCrest({ className = 'h-7 w-7' }: { className?: string }) {
  return (
    <svg
      viewBox="0 0 36 36"
      fill="none"
      xmlns="http://www.w3.org/2000/svg"
      className={className}
      aria-hidden="true"
    >
      {/* Outer Polki Diamond Frame */}
      <path
        d="M18 2L32 18L18 34L4 18L18 2Z"
        stroke="currentColor"
        strokeWidth="1.1"
      />
      {/* Inner Architectural Lotus / Kundan Facet */}
      <path
        d="M18 7.5L26.5 18L18 28.5L9.5 18L18 7.5Z"
        stroke="currentColor"
        strokeWidth="0.75"
        strokeOpacity="0.65"
      />
      <circle cx="18" cy="18" r="2.2" fill="currentColor" />
    </svg>
  );
}

export function Header({ onBookAppointment, onSelectCategory }: HeaderProps) {
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const navItems: Array<{ label: string; href: string; category?: LookbookCategory }> = [
    { label: 'Collections', href: '#collections' },
    { label: 'Bridal Edit', href: '#lookbook', category: 'Necklaces' },
    { label: 'Gold', href: '#lookbook', category: 'Earrings' },
    { label: 'Diamond', href: '#lookbook', category: 'Rings' },
    { label: 'Silver', href: '#lookbook', category: 'Silver Idols' },
    { label: 'Heritage', href: '#heritage' },
    { label: 'Visit Showroom', href: '#showroom' },
  ];

  const handleNavClick = (item: (typeof navItems)[number]) => {
    if (item.category) {
      onSelectCategory(item.category);
    }
    setMobileMenuOpen(false);
  };

  const whatsappDirect = getWhatsAppUrl(
    `Namaste ${BRAND_INFO.name} Delhi NCR, I would like to inquire about your showroom collections.`
  );

  return (
    <header className="sticky top-0 z-40 border-b border-[#e8dfd6] bg-[#faf7f2]/95 backdrop-blur-md">
      <div className="mx-auto flex max-w-7xl items-center justify-between px-4 py-3.5 sm:px-6 lg:py-4">
        {/* Left: Bespoke SVG Crest + Serif Wordmark */}
        <a href="#" className="group flex items-center gap-3">
          <HiranyaCrest className="h-8 w-8 text-[#c9a24d] transition-transform duration-500 group-hover:rotate-45" />
          <div className="flex flex-col">
            <span className="font-serif text-xl font-medium uppercase tracking-[0.28em] text-[#2c0f12] sm:text-[22px]">
              {BRAND_INFO.name}
            </span>
            <span className="text-[9px] font-medium uppercase tracking-[0.32em] text-[#6b1e23]">
              Delhi NCR • Est. 1954
            </span>
          </div>
        </a>

        {/* Center: Minimal Editorial Navigation */}
        <nav aria-label="Primary" className="hidden items-center gap-5 lg:flex xl:gap-7">
          {navItems.map((item) => (
            <a
              key={item.label}
              href={item.href}
              onClick={() => handleNavClick(item)}
              className="relative text-[12px] font-medium uppercase tracking-[0.14em] text-[#3a2a2c] transition-colors hover:text-[#6b1e23] after:absolute after:-bottom-1.5 after:left-0 after:h-[1px] after:w-0 after:bg-[#c9a24d] after:transition-all after:duration-300 hover:after:w-full"
            >
              {item.label}
            </a>
          ))}
        </nav>

        {/* Right: Champagne Gold CTA + Subtle WhatsApp */}
        <div className="flex items-center gap-2.5 sm:gap-3.5">
          <a
            href={whatsappDirect}
            target="_blank"
            rel="noopener noreferrer"
            aria-label="Inquire on WhatsApp"
            title="WhatsApp Concierge"
            className="hidden sm:inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#e8dfd6] text-[#2c0f12] transition-colors hover:border-[#c9a24d] hover:text-[#6b1e23]"
          >
            <MessageCircle className="h-4 w-4 stroke-[1.5]" />
          </a>

          <button
            type="button"
            onClick={() => onBookAppointment()}
            className="inline-flex items-center rounded-[2px] bg-[#c9a24d] px-4 py-2.5 text-[11px] font-semibold uppercase tracking-[0.18em] text-[#2c0f12] transition-colors hover:bg-[#e5c77a] cursor-pointer"
          >
            Book Appointment
          </button>

          <button
            type="button"
            onClick={() => setMobileMenuOpen((prev) => !prev)}
            aria-label="Toggle Menu"
            className="inline-flex h-9 w-9 items-center justify-center rounded-[2px] border border-[#e8dfd6] text-[#2c0f12] lg:hidden"
          >
            {mobileMenuOpen ? <X className="h-4 w-4" /> : <Menu className="h-4 w-4" />}
          </button>
        </div>
      </div>

      {/* Mobile Navigation Drawer */}
      {mobileMenuOpen && (
        <div className="border-t border-[#e8dfd6] bg-[#faf7f2] px-4 py-5 lg:hidden">
          <nav className="flex flex-col space-y-3.5">
            {navItems.map((item) => (
              <a
                key={item.label}
                href={item.href}
                onClick={() => handleNavClick(item)}
                className="border-b border-[#e8dfd6]/60 pb-2.5 text-xs font-medium uppercase tracking-[0.18em] text-[#3a2a2c] hover:text-[#6b1e23]"
              >
                {item.label}
              </a>
            ))}
          </nav>
        </div>
      )}
    </header>
  );
}
