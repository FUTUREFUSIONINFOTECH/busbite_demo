
import highwayHero from '../assets/images/highway_plaza_hero_1795667339325.jpg';
import masalaDosa from '../assets/images/masala_dosa_platter_1795667339414.jpg';
import biryani from '../assets/images/hyderabadi_biryani_pot_1795667339711.jpg';
import filterCoffee from '../assets/images/filter_coffee_snacks_1795667340074.jpg';
import thali from '../assets/images/thali_meal_tray_1795667340245.jpg';
import passengerAvatar from '../assets/images/passenger_profile_avatar_1795775491862.jpg';
import driverAvatar from '../assets/images/driver_profile_avatar_1795775492635.jpg';

export const highwayHeroImage = highwayHero;
export const masalaDosaImage = masalaDosa;
export const biryaniImage = biryani;
export const filterCoffeeImage = filterCoffee;
export const thaliImage = thali;
export const passengerAvatarImage = passengerAvatar;
export const driverAvatarImage = driverAvatar;

const imageMap: Record<string, string> = {
  'highway_plaza_hero_1795667339325.jpg': highwayHero,
  'masala_dosa_platter_1795667339414.jpg': masalaDosa,
  'hyderabadi_biryani_pot_1795667339711.jpg': biryani,
  'filter_coffee_snacks_1795667340074.jpg': filterCoffee,
  'thali_meal_tray_1795667340245.jpg': thali,
  'passenger_profile_avatar_1795775491862.jpg': passengerAvatar,
  'driver_profile_avatar_1795775492635.jpg': driverAvatar,
};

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

  // Preserve external and dynamically uploaded images.
  if (
    value.startsWith('https://') ||
    value.startsWith('http://') ||
    value.startsWith('data:') ||
    value.startsWith('blob:')
  ) {
    return value;
  }

  // Support legacy backend paths and local asset paths.
  const cleanPath = value.split('?')[0].split('#')[0];
  const filename = decodeURIComponent(
    cleanPath.split('/').pop() || ''
  );

  return imageMap[filename] || fallback;
}
