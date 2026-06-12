import { API_BASE_URLS } from '@packages/constants';

import { createHTTPInstance } from './client';

export const adminApiClient = createHTTPInstance(API_BASE_URLS.ADMIN_API);

export const coreApiClient = createHTTPInstance(API_BASE_URLS.CORE_API);

export const internalApiClient = createHTTPInstance('', { skipAuth: true });
