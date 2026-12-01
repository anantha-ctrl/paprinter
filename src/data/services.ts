import type { LucideIcon } from 'lucide-react';
import {
  Flower2,
  IdCard,
  Mail,
  Megaphone,
  Newspaper,
  Printer,
  Receipt,
  Sticker,
} from 'lucide-react';

/** A service we offer — used as a product category. */
export interface Service {
  id: string;
  name: string;
  icon: LucideIcon;
  description: string;
  /** Sizes, papers and finishes available for this service. */
  options: string[];
}

export interface Product {
  id: string;
  name: string;
  /** The service (category) name this product belongs to. */
  category: string;
  description: string;
  icon: LucideIcon;
  options: string[];
  /** Items in the box, for sets (shown as "What's Included"). */
  includes?: string[];
  /** Photo at public/images/printing/<id>.jpg — the icon is shown until it exists. */
  image: string;
}

/** Product-specific details; anything left out comes from the category. */
interface ItemExtra {
  options?: string[];
  includes?: string[];
}

export const SERVICES: Service[] = [
  {
    id: 'visiting-cards',
    name: 'Visiting Cards',
    icon: IdCard,
    description: 'Business cards printed sharp and clean on quality card stock.',
    options: ['Single & double side', 'Matte / gloss lamination', '300–350 GSM card stock', 'Custom design support'],
  },
  {
    id: 'pamphlets-brochures-flyers',
    name: 'Pamphlets, Brochures & Flyers',
    icon: Newspaper,
    description: 'Full-colour pamphlets, folded brochures and flyers to promote your business.',
    options: ['A4, A5 & custom sizes', 'Single / double side', 'Bi-fold & tri-fold', 'Maplitho & art paper'],
  },
  {
    id: 'bill-books',
    name: 'Bill Books & Invoice Books',
    icon: Receipt,
    description: 'Bill, invoice and receipt books with your business details and serial numbers.',
    options: ['Duplicate & triplicate', 'Serial numbering', 'Carbon & NCR paper', 'GST format available'],
  },
  {
    id: 'letterheads-envelopes',
    name: 'Letterheads & Envelopes',
    icon: Mail,
    description: 'Matching letterheads and envelopes for professional business correspondence.',
    options: ['Bond & maplitho paper', 'All envelope sizes', 'Single & multi-colour', 'Matching design set'],
  },
  {
    id: 'stickers',
    name: 'Stickers',
    icon: Sticker,
    description: 'Custom stickers and labels for products, packaging and branding.',
    options: ['Paper & vinyl stickers', 'Any shape or size', 'Gloss / matte finish', 'Sheets or die-cut'],
  },
  {
    id: 'offset-digital-printing',
    name: 'Offset & Digital Printing',
    icon: Printer,
    description: 'Offset for bulk quantities at the best rate, digital for quick short runs.',
    options: ['Bulk offset printing', 'Short-run digital', 'Single to full colour', 'Wide paper choice'],
  },
  {
    id: 'notice-temple-festival-printing',
    name: 'Notice & Temple Festival Printing',
    icon: Megaphone,
    description: 'Notices, invitations and festival announcements for temples and functions.',
    options: ['Deity & temple images', 'Programme & donor lists', 'Single / multi-colour', 'Bulk quantities'],
  },
  {
    id: 'vibhuti-cover',
    name: 'Vibhuti Cover',
    icon: Flower2,
    description: 'Printed vibhuti (sacred ash) covers for temples and festivals, in bulk.',
    options: ['Temple name & deity', 'Custom sizes', 'Bulk quantities', 'Single / multi-colour'],
  },
];

export const CATEGORIES: string[] = SERVICES.map((s) => s.name);

/**
 * Products listed under each service (category):
 * [name, description, optional product-specific options / includes].
 */
const ITEMS: Record<string, [name: string, description: string, extra?: ItemExtra][]> = {
  'Visiting Cards': [
    ['Single Side Visiting Cards', 'Clean one-sided business cards with your name, logo and contact details.'],
    ['Double Side Visiting Cards', 'Two-sided cards — use the back for your services, map or QR code.'],
    ['Laminated Visiting Cards', 'Matte or gloss lamination for a premium feel and longer life.'],
  ],
  'Pamphlets, Brochures & Flyers': [
    ['Pamphlets & Handbills', 'Low-cost pamphlets for shop openings, offers and door-to-door distribution.'],
    [
      '3 in 1 Gift Set : Notebook | Pen | Keychain | Box',
      'A notebook, pen and keychain presented together in a gift box — printed with your company name or logo. Ideal for corporate gifts, employee welcome kits, events and festive gifting.',
      {
        includes: ['Notebook', 'Pen', 'Keychain', 'Gift Box'],
        options: [
          'Logo / name printing on items',
          'Custom printed box',
          'Choice of colours',
          'Bulk order pricing',
        ],
      },
    ],
    ['Flyers', 'Bright, full-colour flyers for events, promotions and announcements.'],
  ],
  'Bill Books & Invoice Books': [
    ['Bill Books', 'Bill books with your shop name, address and serial numbering.'],
    ['GST Invoice Books', 'Invoice books with GSTIN and tax columns in duplicate or triplicate.'],
    ['Receipt Books', 'Cash and payment receipt books on carbon or NCR paper.'],
  ],
  'Letterheads & Envelopes': [
    ['Letterheads', 'Company letterheads printed on quality bond paper.'],
    ['Printed Envelopes', 'Envelopes in all standard sizes with your logo and address.'],
    ['Letterhead & Envelope Set', 'A matching set designed together for a consistent brand look.'],
  ],
  Stickers: [
    ['Product Label Stickers', 'Labels for bottles, jars, boxes and packets with your product details.'],
    ['Logo & Branding Stickers', 'Logo stickers for packaging, bags, shop windows and vehicles.'],
    ['Custom Shape Stickers', 'Stickers cut to any shape or size you need.'],
  ],
  'Offset & Digital Printing': [
    ['Bulk Offset Printing', 'High-volume offset printing at the best per-copy rate.'],
    ['Digital Printing', 'Quick short-run digital printing — small quantities, fast turnaround.'],
    ['Multi-colour Printing', 'Single, two-colour and full-colour printing jobs of every kind.'],
  ],
  'Notice & Temple Festival Printing': [
    ['Temple Festival Notices', 'Festival notices with programme details, deity images and donor lists.'],
    ['Function & Event Notices', 'Notices for functions, meetings and community events.'],
    ['Invitations', 'Invitations for temple festivals, functions and ceremonies.'],
  ],
  'Vibhuti Cover': [
    ['Printed Vibhuti Covers', 'Vibhuti covers printed with the temple name and deity image.'],
    ['Custom Size Vibhuti Covers', 'Vibhuti covers made to your size, in bulk quantities.'],
  ],
};

function slug(s: string): string {
  return s.toLowerCase().replace(/&/g, 'and').replace(/[^a-z0-9]+/g, '-').replace(/^-|-$/g, '');
}

export const PRODUCTS: Product[] = SERVICES.flatMap((service) =>
  (ITEMS[service.name] ?? []).map(([name, description, extra]) => ({
    id: slug(name),
    name,
    category: service.name,
    description,
    icon: service.icon,
    options: extra?.options ?? service.options,
    includes: extra?.includes,
    image: `/images/printing/${slug(name)}.jpg`,
  }))
);

export const BUSINESS = {
  name: 'PA Printers',
  tagline: 'Offset, Digital Printers',
  email: 'paprintersofficial@gmail.com',
  owner: 'Hirishraj B',
  phone: '+91 87540 89068',
  phoneHref: 'tel:+918754089068',
  address: 'No. 46C, Nehruji Street, Erodetaxina Office, Sastri Nagar, Erode - 638002',
};

export const WHATSAPP_NUMBER = '918754089068';

/** Link to the products section, filtered to one service. */
export function categoryLink(category: string): string {
  return `/?category=${encodeURIComponent(category)}#products`;
}

/** The sections of the one-page site, in page order (used by the navbar). */
export const SECTIONS = [
  { id: 'home', label: 'Home' },
  { id: 'products', label: 'Products' },
  { id: 'about', label: 'About Us' },
  { id: 'contact', label: 'Contact' },
] as const;

/** Link that scrolls to a section of the page. */
export function sectionLink(id: string): string {
  return `/#${id}`;
}

export function whatsappLink(item?: { name: string }): string {
  const message = item
    ? `Hello, I would like to enquire about ${item.name}. Please share the price, available options and delivery time.`
    : 'Hello, I would like to enquire about your printing services. Please share the details and prices.';

  return `https://wa.me/${WHATSAPP_NUMBER}?text=${encodeURIComponent(message)}`;
}
