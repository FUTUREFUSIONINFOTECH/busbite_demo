
import highwayHeroImage from '../assets/images/highway_plaza_hero_1795667339325.jpg';
import masalaDosaImage from '../assets/images/masala_dosa_platter_1795667339414.jpg';
import biryaniImage from '../assets/images/hyderabadi_biryani_pot_1795667339711.jpg';
import filterCoffeeImage from '../assets/images/filter_coffee_snacks_1795667340074.jpg';
import thaliImage from '../assets/images/thali_meal_tray_1795667340245.jpg';

// Export names required by PassengerPortal.tsx and RestaurantPortal.tsx
export {
  highwayHeroImage,
  masalaDosaImage,
  biryaniImage,
  filterCoffeeImage,
  thaliImage,
};

/**
 * Resolves database image paths to Vite-bundled image URLs.
 * External HTTP, HTTPS, data and blob URLs are preserved.
 */
export function resolveBusBiteImage(
  image?: string | null,
  fallback: string = masalaDosaImage
): string {
  if (!image || typeof image !== 'string') {
    return fallback;
  }

  const value = image.trim();

  if (!value) {
    return fallback;
  }

  // Preserve externally hosted or dynamically generated images.
  if (/^(https?:\/\/|data:|blob:)/i.test(value)) {
    return value;
  }

  const normalized = value.toLowerCase();

  if (normalized.includes('highway_plaza_hero')) {
    return highwayHeroImage;
  }

  if (normalized.includes('masala_dosa_platter')) {
    return masalaDosaImage;
  }

  if (normalized.includes('hyderabadi_biryani')) {
    return biryaniImage;
  }

  if (normalized.includes('filter_coffee_snacks')) {
    return filterCoffeeImage;
  }

  if (normalized.includes('thali_meal_tray')) {
    return thaliImage;
  }

  return fallback;
}
