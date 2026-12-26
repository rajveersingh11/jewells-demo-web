import { useState } from 'react';
import {
  AppointmentModal,
  type AppointmentInitialState,
} from './components/AppointmentModal';
import { Footer } from './components/Footer';
import { Header } from './components/Header';
import { HeritageBanner } from './components/HeritageBanner';
import { HeroBanner } from './components/HeroBanner';
import { HuidPolicyDrawer } from './components/HuidPolicyDrawer';
import { LookbookGallery } from './components/LookbookGallery';
import { MobileBottomBar } from './components/MobileBottomBar';
import { PieceInquiryModal } from './components/PieceInquiryModal';
import { PrivateExperience } from './components/PrivateExperience';
import { SavingsScheme } from './components/SavingsScheme';
import { ShowroomLocator } from './components/ShowroomLocator';
import { SignatureCollections } from './components/SignatureCollections';
import { TopTrustBar } from './components/TopTrustBar';
import { TrustPillars } from './components/TrustPillars';
import type { LookbookCategory, LookbookPiece } from './data/showroomData';

export function App() {
  const [activeCategory, setActiveCategory] = useState<LookbookCategory>('All');
  const [inspectedPiece, setInspectedPiece] = useState<LookbookPiece | null>(null);
  const [appointmentOpen, setAppointmentOpen] = useState(false);
  const [appointmentInit, setAppointmentInit] = useState<AppointmentInitialState>({});
  const [huidDrawerOpen, setHuidDrawerOpen] = useState(false);

  const openAppointmentModal = (init: AppointmentInitialState = {}) => {
    setAppointmentInit(init);
    setAppointmentOpen(true);
  };

  const handleReservePiece = (piece: LookbookPiece) => {
    setInspectedPiece(null);
    openAppointmentModal({
      visitType: 'In-Store Visit',
      interestCategory:
        piece.category === 'Silver Idols'
          ? 'Silver'
          : piece.purityBadge.includes('18K')
            ? 'Diamond'
            : 'Bridal',
      pieceName: piece.name,
    });
  };

  return (
    <div id="top" className="silk-grain min-h-screen bg-[#faf7f2] text-[#3a2a2c]">
      {/* 1. Top Trust & Live Rate Bar */}
      <TopTrustBar onOpenHuidGuide={() => setHuidDrawerOpen(true)} />

      {/* 2. Sticky Minimal Header */}
      <Header
        onBookAppointment={(cat) =>
          openAppointmentModal(cat ? { interestCategory: cat } : {})
        }
        onSelectCategory={(cat) => setActiveCategory(cat)}
      />

      <main>
        {/* 3. Full-Bleed Editorial Hero Banner */}
        <HeroBanner
          onBookPrivateViewing={() =>
            openAppointmentModal({ visitType: 'In-Store Visit', interestCategory: 'Bridal' })
          }
        />

        {/* 4. Signature Collections Showcase */}
        <SignatureCollections onSelectCollection={(cat) => setActiveCategory(cat)} />

        {/* 5. Interactive Lookbook / Collection Gallery */}
        <LookbookGallery
          activeCategory={activeCategory}
          onCategoryChange={setActiveCategory}
          onInspectPiece={(piece) => setInspectedPiece(piece)}
        />

        {/* 6. Our Heritage & Craftsmanship Split Banner */}
        <HeritageBanner
          onBookAppointment={() =>
            openAppointmentModal({ visitType: 'In-Store Visit', interestCategory: 'Gold' })
          }
        />

        {/* 7. The Trust & Purity Pillars Strip */}
        <TrustPillars />

        {/* 8. Private Showroom Experience & Video Call Banner */}
        <PrivateExperience
          onBookVisit={(visitType) =>
            openAppointmentModal({ visitType, interestCategory: 'Bridal' })
          }
        />

        {/* 9. Monthly Jewellery Savings Scheme Teaser */}
        <SavingsScheme
          onLearnMore={() =>
            openAppointmentModal({
              visitType: 'In-Store Visit',
              interestCategory: 'Savings Plan',
            })
          }
        />

        {/* 10. Flagship Showroom Locator */}
        <ShowroomLocator
          onBookVisit={() =>
            openAppointmentModal({ visitType: 'In-Store Visit', interestCategory: 'Bridal' })
          }
        />
      </main>

      {/* 11. Luxury Footer */}
      <Footer onOpenHuidGuide={() => setHuidDrawerOpen(true)} />

      {/* Interactive Modals & Mobile Bar */}
      <HuidPolicyDrawer
        isOpen={huidDrawerOpen}
        onClose={() => setHuidDrawerOpen(false)}
        onBookVisit={() =>
          openAppointmentModal({ visitType: 'In-Store Visit', interestCategory: 'Gold' })
        }
      />
      <PieceInquiryModal
        piece={inspectedPiece}
        onClose={() => setInspectedPiece(null)}
        onReserveInStore={handleReservePiece}
      />

      <AppointmentModal
        isOpen={appointmentOpen}
        initialState={appointmentInit}
        onClose={() => setAppointmentOpen(false)}
      />

      <MobileBottomBar onBookVisit={() => openAppointmentModal()} />
    </div>
  );
}

export default App;
