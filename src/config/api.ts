
const configuredApiUrl = (
  import.meta.env.VITE_API_BASE_URL ||
  'https://busbitedemo.onrender.com'
).trim();

export const API_URL = configuredApiUrl.replace(/\/+$/, '');

export const WS_URL = API_URL
  .replace(/^https:/i, 'wss:')
  .replace(/^http:/i, 'ws:');

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/')
    ? path
    : `/${path}`;

  return `${API_URL}${normalizedPath}`;
}
