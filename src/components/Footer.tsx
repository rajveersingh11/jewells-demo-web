import { MessageCircle } from 'lucide-react';
import { BRAND_INFO, getWhatsAppUrl } from '../data/showroomData';
import { HiranyaCrest } from './Header';

const CURRENT_YEAR = new Date().getFullYear();

interface FooterProps {
  onOpenHuidGuide: () => void;
}

export function Footer({ onOpenHuidGuide }: FooterProps) {
  const whatsappLink = getWhatsAppUrl(
    `Namaste ${BRAND_INFO.name} Delhi NCR, I would like to connect with your showroom.`
  );

  return (
    <footer className="bg-[#2c0f12] text-[#faf7f2] border-t border-[#c9a24d]/25 pb-24 md:pb-10">
      <div className="mx-auto max-w-7xl px-4 pt-14 pb-10 sm:px-6">
        <div className="grid grid-cols-1 gap-10 md:grid-cols-12">
          {/* Brand Logo & Tagline */}
          <div className="md:col-span-4">
            <div className="flex items-center gap-3">
              <HiranyaCrest className="h-8 w-8 text-[#c9a24d]" />
              <span className="font-serif text-2xl font-medium uppercase tracking-[0.28em] text-[#faf7f2]">
                {BRAND_INFO.name}
              </span>
            </div>
            <p className="mt-4 max-w-xs text-xs leading-relaxed text-[#faf7f2]/75">
              {BRAND_INFO.tagline}. Crafting BIS Hallmarked 22K gold, Polki Kundan, and
              certified natural diamond heirlooms for discerning families across Delhi NCR.
            </p>
            <div className="mt-6 flex items-center gap-3">
              <a
                href="#showroom"
                aria-label="Instagram"
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#c9a24d]/30 text-[#e5c77a] transition-colors hover:border-[#e5c77a] hover:bg-[#6b1e23]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <rect width="20" height="20" x="2" y="2" rx="5" ry="5" />
                  <path d="M16 11.37A4 4 0 1 1 12.63 8 4 4 0 0 1 16 11.37z" />
                  <line x1="17.5" x2="17.51" y1="6.5" y2="6.5" />
                </svg>
              </a>
              <a
                href="#showroom"
                aria-label="Facebook"
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#c9a24d]/30 text-[#e5c77a] transition-colors hover:border-[#e5c77a] hover:bg-[#6b1e23]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M18 2h-3a5 5 0 0 0-5 5v3H7v4h3v8h4v-8h3l1-4h-4V7a1 1 0 0 1 1-1h3z" />
                </svg>
              </a>
              <a
                href="#showroom"
                aria-label="YouTube"
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#c9a24d]/30 text-[#e5c77a] transition-colors hover:border-[#e5c77a] hover:bg-[#6b1e23]"
              >
                <svg className="h-4 w-4" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round">
                  <path d="M2.5 17a24.12 24.12 0 0 1 0-10 2 2 0 0 1 1.4-1.4 49.56 49.56 0 0 1 16.2 0A2 2 0 0 1 21.5 7a24.12 24.12 0 0 1 0 10 2 2 0 0 1-1.4 1.4 49.55 49.55 0 0 1-16.2 0A2 2 0 0 1 2.5 17" />
                  <path d="m10 15 5-3-5-3v6Z" />
                </svg>
              </a>
              <a
                href={whatsappLink}
                target="_blank"
                rel="noopener noreferrer"
                aria-label="WhatsApp"
                className="flex h-9 w-9 items-center justify-center rounded-[4px] border border-[#c9a24d]/30 text-[#e5c77a] transition-colors hover:border-[#e5c77a] hover:bg-[#6b1e23]"
              >
                <MessageCircle className="h-4 w-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e5c77a]">
              Quick Links
            </h4>
            <ul className="mt-4 space-y-2.5 text-xs text-[#faf7f2]/80">
              <li>
                <a href="#collections" className="hover:text-[#e5c77a] transition-colors">
                  Collections
                </a>
              </li>
              <li>
                <a href="#heritage" className="hover:text-[#e5c77a] transition-colors">
                  Heritage &amp; Craftsmanship
                </a>
              </li>
              <li>
                <a href="#top" className="hover:text-[#e5c77a] transition-colors">
                  Today&apos;s Gold Rate
                </a>
              </li>
              <li>
                <button
                  type="button"
                  onClick={onOpenHuidGuide}
                  className="hover:text-[#e5c77a] transition-colors cursor-pointer"
                >
                  Exchange &amp; Purity Policy
                </button>
              </li>
            </ul>
          </div>

          {/* Showroom Contact & Hours */}
          <div className="md:col-span-5">
            <h4 className="text-[11px] font-semibold uppercase tracking-[0.22em] text-[#e5c77a]">
              Delhi NCR Flagship Showroom
            </h4>
            <div className="mt-4 space-y-2.5 text-xs leading-relaxed text-[#faf7f2]/80">
              <p>{BRAND_INFO.address}</p>
              <p>{BRAND_INFO.hours}</p>
              <p className="tabular-nums-spec">
                Concierge &amp; WhatsApp:{' '}
                <a
                  href={BRAND_INFO.phoneHref}
                  className="font-semibold text-[#e5c77a] hover:underline"
                >
                  {BRAND_INFO.phoneDisplay}
                </a>
              </p>
            </div>
          </div>
        </div>

        <div className="mt-12 flex flex-col items-center justify-between gap-3 border-t border-[#c9a24d]/20 pt-6 text-[11px] text-[#faf7f2]/60 sm:flex-row">
          <p>© {CURRENT_YEAR} {BRAND_INFO.name} Fine Jewellers. All rights reserved.</p>
          <p>Digital Showroom • BIS Hallmarked &amp; HUID Verified</p>
        </div>

        <div className="mt-4 text-center text-[11px] text-[#faf7f2]/65">
          This website is a{' '}
          <a
            href="https://skyonitsolutions.com"
            target="_blank"
            rel="noopener noreferrer"
            className="font-semibold text-[#e5c77a] underline decoration-[#c9a24d]/50 underline-offset-4 transition-colors hover:text-[#faf7f2]"
          >
            SKYON IT SOLUTIONS
          </a>{' '}
          demo website for jewellery shops &amp; showrooms.
        </div>
      </div>
    </footer>
  );
}
