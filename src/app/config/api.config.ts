// Adresses de l'API du TP (Swagger : https://apilb.tridevs.net/explorer/)
const API_BASE = 'https://apilb.tridevs.net/api';

export const API = {
  base: API_BASE,
  cvs: `${API_BASE}/personnes`,
  login: `${API_BASE}/Users/login`,
  logout: `${API_BASE}/Users/logout`,
} as const;
