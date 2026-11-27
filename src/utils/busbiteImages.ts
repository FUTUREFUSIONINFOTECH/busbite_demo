import highwayHeroImage from '../assets/images/highway_plaza_hero_1795667339325.jpg';
import masalaDosaImage from '../assets/images/masala_dosa_platter_1795667339414.jpg';
import biryaniImage from '../assets/images/hyderabadi_biryani_pot_1795667339711.jpg';
import filterCoffeeImage from '../assets/images/filter_coffee_snacks_1795667340074.jpg';
import thaliImage from '../assets/images/thali_meal_tray_1795667340245.jpg';

export {
  highwayHeroImage,
  masalaDosaImage,
  biryaniImage,
  filterCoffeeImage,
  thaliImage,
};

/**
 * Converts image identifiers returned by the API into Vite-bundled URLs.
 * Absolute remote, data and blob URLs are preserved.
 */
export function resolveBusBiteImage(
  image?: string | null,
  fallback: string = masalaDosaImage,
): string {
  if (typeof image !== 'string' || !image.trim()) return fallback;

  const value = image.trim();
  if (/^(https?:\/\/|data:|blob:)/i.test(value)) return value;

  const normalized = value.toLowerCase().replace(/\\/g, '/');

  if (normalized.includes('highway_plaza_hero')) return highwayHeroImage;
  if (normalized.includes('masala_dosa_platter')) return masalaDosaImage;
  if (normalized.includes('hyderabadi_biryani')) return biryaniImage;
  if (normalized.includes('filter_coffee_snacks')) return filterCoffeeImage;
  if (normalized.includes('thali_meal_tray')) return thaliImage;

  return fallback;
}
