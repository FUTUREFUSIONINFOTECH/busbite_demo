
const BASE_URL = import.meta.env.BASE_URL;

export function getAssetUrl(path?: string | null): string {
  if (!path) return '';

  // Preserve external and generated URLs
  if (/^(https?:|data:|blob:)/i.test(path)) {
    return path;
  }

  const cleanPath = path.replace(/^\/+/, '');

  // Avoid duplicating the GitHub Pages base path
  if (cleanPath.startsWith('busbite_demo/')) {
    return `/${cleanPath}`;
  }

  return `${BASE_URL}${cleanPath}`;
}
