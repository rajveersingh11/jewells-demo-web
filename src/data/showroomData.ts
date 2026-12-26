export type LookbookCategory =
  | 'All'
  | 'Necklaces'
  | 'Earrings'
  | 'Rings'
  | 'Silver Idols';

export interface MetalRate {
  label: string;
  purity: string;
  ratePerGram: string;
  note: string;
}

export interface SignatureCollection {
  id: string;
  title: string;
  subtitle: string;
  description: string;
  image: string;
  targetCategory: LookbookCategory;
}

export interface LookbookPiece {
  id: string;
  name: string;
  category: Exclude<LookbookCategory, 'All'>;
  purityBadge: string;
  puritySpec: string;
  netWeight: string;
  certification: string;
  craftsmanshipNote: string;
  image: string;
}

export const BRAND_INFO = {
  name: 'Hiranya',
  tagline: 'Fine Jewellers & Bridal Atelier • Est. 1954',
  city: 'Delhi NCR',
  phoneDisplay: '+91 70148 65202',
  phoneHref: 'tel:+917014865202',
  whatsappNumber: '917014865202',
  email: 'concierge@hiranyajewels.in',
  address: 'M-24, Heritage Arcade, South Extension Part II, New Delhi, Delhi NCR – 110049',
  hours: 'Open Daily: 11:00 AM – 8:30 PM (Valet Parking Available)',
  directionsUrl: 'https://maps.google.com/?q=South+Extension+Part+II+New+Delhi',
};

export function getWhatsAppUrl(message: string): string {
  return `https://wa.me/${BRAND_INFO.whatsappNumber}?text=${encodeURIComponent(message)}`;
}

export const LIVE_METAL_RATES: MetalRate[] = [
  {
    label: '24K Pure Gold',
    purity: '999 Fineness',
    ratePerGram: '₹12,714/g',
    note: 'Standard bullion benchmark',
  },
  {
    label: '22K Heritage Gold',
    purity: '916 BIS Hallmark',
    ratePerGram: '₹11,654/g',
    note: 'Bridal & traditional jewellery',
  },
  {
    label: '18K Fine Gold',
    purity: '750 BIS Hallmark',
    ratePerGram: '₹9,535/g',
    note: 'Diamond & solitaire settings',
  },
  {
    label: '925 Sterling Silver',
    purity: '92.5% Pure',
    ratePerGram: '₹128/g',
    note: 'Sacred idols & ceremonial ware',
  },
];

const assetUrl = (path: string) => `${import.meta.env.BASE_URL}${path}`;

export const SIGNATURE_COLLECTIONS: SignatureCollection[] = [
  {
    id: 'bridal-edit',
    title: 'The Bridal Edit',
    subtitle: 'Jadau & Polki',
    description:
      'Hand-strung uncut Polki and Bikaneri Meenakari heirlooms curated for modern maharanis.',
    image: assetUrl('images/col-bridal.jpg'),
    targetCategory: 'Necklaces',
  },
  {
    id: 'heritage-gold',
    title: 'Heritage Gold',
    subtitle: '22K Nakshi Gold',
    description:
      'Sculptural 22K BIS hallmarked gold inspired by royal courts and sacred temple motifs.',
    image: assetUrl('images/col-heritage-gold.jpg'),
    targetCategory: 'Earrings',
  },
  {
    id: 'signature-diamonds',
    title: 'Signature Diamonds',
    subtitle: 'Natural Solitaires',
    description:
      'Ethically sourced natural diamonds set in architectural 18K champagne and rose gold.',
    image: assetUrl('images/col-diamonds.jpg'),
    targetCategory: 'Rings',
  },
];

export const LOOKBOOK_CATEGORIES: LookbookCategory[] = [
  'All',
  'Necklaces',
  'Earrings',
  'Rings',
  'Silver Idols',
];

export const LOOKBOOK_PIECES: LookbookPiece[] = [
  {
    id: 'hr-nck-01',
    name: 'Maharani Polki & Pearl Choker',
    category: 'Necklaces',
    purityBadge: '22K BIS Hallmark',
    puritySpec: '22K (916) Gold • Syndicate Polki',
    netWeight: '68.40 g (Est. Net Gold)',
    certification: 'BIS Hallmarked • HUID Verified',
    craftsmanshipNote:
      'Handcrafted over 240 karigar hours with Basra-inspired pearl drops and reverse meenakari.',
    image: assetUrl('images/piece-necklace-kundan.jpg'),
  },
  {
    id: 'hr-nck-02',
    name: 'Noor Solitaire Rivière Collar',
    category: 'Necklaces',
    purityBadge: '18K IGI Certified',
    puritySpec: '18K (750) Gold • EF-VVS Natural Diamonds',
    netWeight: '34.20 g • 9.45 ct Diamonds',
    certification: 'IGI Certified • HUID Verified',
    craftsmanshipNote:
      'Graduated natural round and marquise diamonds articulated for fluid drape.',
    image: assetUrl('images/piece-necklace-diamond.jpg'),
  },
  {
    id: 'hr-ear-01',
    name: 'Suryavanshi Nakshi Jhumkas',
    category: 'Earrings',
    purityBadge: '22K BIS Hallmark',
    puritySpec: '22K (916) Antique Gold • Natural Rubies',
    netWeight: '28.60 g (Pair)',
    certification: 'BIS Hallmarked • HUID Verified',
    craftsmanshipNote:
      'Deep repoussé temple carving finished with hand-woven gold ghungroo clusters.',
    image: assetUrl('images/piece-earrings-jhumka.jpg'),
  },
  {
    id: 'hr-rng-01',
    name: 'Nakshatra Cushion Solitaire Ring',
    category: 'Rings',
    purityBadge: '18K IGI Certified',
    puritySpec: '18K (750) Champagne Gold • 1.85 ct Solitaire',
    netWeight: '6.40 g • EF-VVS1 Clarity',
    certification: 'IGI Dossier • Laser Inscribed',
    craftsmanshipNote:
      'A radiant cushion-cut centre stone elevated by a whisper-thin pavé gallery.',
    image: assetUrl('images/piece-ring-solitaire.jpg'),
  },
  {
    id: 'hr-rng-02',
    name: 'Rani Heritage Polki Cocktail Ring',
    category: 'Rings',
    purityBadge: '22K BIS Hallmark',
    puritySpec: '22K (916) Gold • Rose-Cut Polki Diamond',
    netWeight: '11.20 g',
    certification: 'BIS Hallmarked • HUID Verified',
    craftsmanshipNote:
      'Sculpted rawa granulation surrounds a luminous table-cut polki diamond.',
    image: assetUrl('images/piece-ring-polki.jpg'),
  },
  {
    id: 'hr-slv-01',
    name: 'Siddhivinayak Nakshi Ganesha Idol',
    category: 'Silver Idols',
    purityBadge: '925 Sterling Silver',
    puritySpec: '925 Hallmarked Sterling Silver • Antique Finish',
    netWeight: '420.00 g',
    certification: 'BIS 925 Silver Purity Certified',
    craftsmanshipNote:
      'Hand-chased sacred iconography seated on a double-lotus pedestal for home altars.',
    image: assetUrl('images/piece-silver-ganesha.jpg'),
  },
];
