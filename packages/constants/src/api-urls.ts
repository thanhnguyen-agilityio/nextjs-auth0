export const API_BASE_URLS = {
  ADMIN_API: process.env.NEXT_PUBLIC_ADMIN_API_URL ?? '',
  CORE_API: process.env.NEXT_PUBLIC_CORE_API_URL ?? '',
} as const;

export const API_ENDPOINTS = {
  AUTH: {
    LOGIN: '/auth/login',
    LOGOUT: '/auth/logout',
    REFRESH: '/auth/refresh',
  },
} as const;
