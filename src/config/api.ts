
const API_BASE_URL = 'https://busbitedemo.onrender.com';

export const API_URL = API_BASE_URL.replace(/\/+$/, '');

export const WS_URL = API_URL.replace(/^http/i, 'ws');

export function getApiUrl(path: string): string {
  const normalizedPath = path.startsWith('/') ? path : `/${path}`;
  return `${API_URL}${normalizedPath}`;
}

export { API_BASE_URL };
