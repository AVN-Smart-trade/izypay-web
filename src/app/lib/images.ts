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

/**
 * Product photographs in public/images/products (credits: public/images/products/CREDITS.md).
 * Matched on words in the product name, first rule wins, so order matters
 * ("sugar beans" must be tested before "sugar").
 */
const PRODUCT_PHOTO_RULES: Array<[RegExp, string]> = [
  [/sugar beans|\bbeans?\b/, 'beans'],
  [/green maize|maize cobs?|mealies? cobs?|sweet ?corn/, 'green-maize'],
  [/maize meal|mealie|cornmeal|\bsadza\b/, 'maize-meal'],
  [/tomato/, 'tomatoes'],
  [/onion/, 'onions'],
  [/cabbage/, 'cabbage'],
  [/carrot/, 'carrots'],
  [/butternut|squash|pumpkin/, 'butternut'],
  [/\brice\b/, 'rice'],
  [/cooking oil|vegetable oil|sunflower oil|\boil\b/, 'cooking-oil'],
  [/\bsugar\b/, 'sugar'],
  [/\bsalt\b/, 'salt'],
  [/flour/, 'flour'],
  [/groundnut|peanut|nyimo/, 'groundnuts'],
  [/solar|lantern/, 'solar-lantern'],
  [/power ?bank/, 'power-bank'],
  [/charger/, 'phone-charger'],
  [/usb|cable/, 'usb-cable'],
  [/\bled\b|bulb/, 'led-bulbs'],
  [/ear ?phones?|ear ?buds?|headphones?/, 'earphones'],
  [/laundry soap|soap bar|\bsoap\b/, 'laundry-soap'],
  [/washing powder|detergent/, 'washing-powder'],
  [/\btea\b/, 'tea-bags'],
  [/margarine|spread/, 'margarine'],
];

/** The matching product photograph for a product name, or null when there is no suitable one. */
export function productPhoto(name: string): string | null {
  const n = name.toLowerCase();
  for (const [re, slug] of PRODUCT_PHOTO_RULES) {
    if (re.test(n)) return `/images/products/${slug}.jpg`;
  }
  return null;
}
