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
  /** Sweet potato and onion stall, Mbare market, Harare. */
  shopkeeper: { src: '/images/mbare-sweet-potatoes.jpg', fallback: ABOUT_IMAGE },
  /** Women selling spices, Mbare market, Harare. */
  marketVendor: { src: '/images/mbare-spice-sellers.jpg', fallback: ABOUT_IMAGE },
  /** A street vendor in Harare. */
  tradersAtStall: { src: '/images/harare-street-vendor.jpg', fallback: HERO_IMAGE },
  /** The Harare skyline. */
  harare: { src: '/images/harare-skyline.jpg', fallback: HERO_IMAGE },
} satisfies Record<string, PhotoSource>;

export type PhotoName = keyof typeof PHOTOS;

/** Credits the licences require (see public/images/CREDITS.md). Shown wherever the photo is the main background. */
export const PHOTO_CREDITS: Partial<Record<PhotoName, string>> = {
  shopkeeper: 'Photo: Shack Dwellers International, CC BY 2.0',
  marketVendor: 'Photo: Shack Dwellers International, CC BY 2.0',
  tradersAtStall: 'Photo: Ben Chanz Chanditeya, CC BY-SA 4.0',
};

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