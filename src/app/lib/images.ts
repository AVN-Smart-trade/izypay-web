/**
 * Central list of photographs.
 *
 * Put real photos in `public/images/` using the file names below and they are used automatically.
 * Until a file exists, `fallback` (an existing remote photo) is shown instead, so no page ever has a broken image.
 */
export const HERO_IMAGE =
  'https://images.unsplash.com/photo-1662831328216-2c14f3c61939?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxaaW1iYWJ3ZSUyMEhhcmFyZSUyMHNreWxpbmUlMjBjaXR5fGVufDF8fHx8MTc3MjQ5NTU1MXww&ixlib=rb-4.1.0&q=80&w=1600';
export const ABOUT_IMAGE =
  'https://images.unsplash.com/photo-1751130562241-3323a0362831?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxBZnJpY2FuJTIwd29tYW4lMjBtYXJrZXQlMjB2ZW5kb3IlMjBlbnRyZXByZW5ldXJ8ZW58MXx8fHwxNzcyNDk1NTUyfDA&ixlib=rb-4.1.0&q=80&w=1080';

export interface PhotoSource {
  src: string;
  fallback: string;
}

export const PHOTOS = {
  /** A shopkeeper behind her counter. */
  shopkeeper: { src: '/images/zim-shopkeeper.jpg', fallback: ABOUT_IMAGE },
  /** A market trader paying and getting paid by phone. */
  marketVendor: { src: '/images/zim-market-vendor.jpg', fallback: ABOUT_IMAGE },
  /** Two traders checking a mobile payment at a stall. */
  tradersAtStall: { src: '/images/zim-traders-stall.jpg', fallback: HERO_IMAGE },
  /** The Harare skyline. */
  harare: { src: '/images/harare-skyline.jpg', fallback: HERO_IMAGE },
} satisfies Record<string, PhotoSource>;

export type PhotoName = keyof typeof PHOTOS;

/** Which photo each portal's home banner uses. */
export const PORTAL_PHOTO: Record<string, PhotoName> = {
  customer: 'marketVendor',
  vendor: 'shopkeeper',
  agent: 'tradersAtStall',
  admin: 'harare',
  government: 'harare',
};

/** Deterministic placeholder picture for a product that has none of its own. */
export function productPlaceholder(seed: string | number, w = 600, h = 450): string {
  return `https://picsum.photos/seed/${encodeURIComponent(String(seed))}/${w}/${h}`;
}