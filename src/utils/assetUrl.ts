
const BASE_URL = import.meta.env.BASE_URL;

export function getAssetUrl(
  imagePath?: string | null
): string {
  if (!imagePath) {
    return '';
  }

  // External URLs and data URLs
  if (
    imagePath.startsWith('http://') ||
    imagePath.startsWith('https://') ||
    imagePath.startsWith('data:') ||
    imagePath.startsWith('blob:')
  ) {
    return imagePath;
  }

  // Remove leading slash
  const cleanPath = imagePath.replace(/^\/+/, '');

  // Handle backend paths
  if (cleanPath.startsWith('src/assets/')) {
    return `${BASE_URL}${cleanPath}`;
  }

  // Handle normal public assets
  return `${BASE_URL}${cleanPath}`;
}
