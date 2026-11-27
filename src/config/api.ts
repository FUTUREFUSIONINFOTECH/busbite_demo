const DEFAULT_API_URL = 'https://busbite-backend.onrender.com';

function normalizeBaseUrl(value: string): string {
  return value.trim().replace(/\/+$/, '');
}

export const API_URL = normalizeBaseUrl(
  import.meta.env.VITE_API_BASE_URL || DEFAULT_API_URL
);

export const WS_URL = API_URL.replace(/^http:/i, 'ws:').replace(
  /^https:/i,
  'wss:'
);

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_URL}${normalizedPath}`;
}