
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

export function resolveBusBiteImage(
  image?: string | null,
  fallback: string = masalaDosaImage
): string {
  if (!image) return fallback;

  const value = image.toLowerCase();

  if (value.includes('highway_plaza_hero')) {
    return highwayHeroImage;
  }

  if (value.includes('masala_dosa_platter')) {
    return masalaDosaImage;
  }

  if (value.includes('hyderabadi_biryani')) {
    return biryaniImage;
  }

  if (value.includes('filter_coffee_snacks')) {
    return filterCoffeeImage;
  }

  if (value.includes('thali_meal_tray')) {
    return thaliImage;
  }

  // Preserve externally hosted image URLs.
  if (/^https?:\/\//i.test(image)) {
    return image;
  }

  return fallback;
}
