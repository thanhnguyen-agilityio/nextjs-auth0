export const ERROR_MESSAGES = {
  NETWORK_ERROR: 'Network issue. Please try again.',
  TIMEOUT: 'Request timed out. Please try again.',
  UNAUTHORIZED: 'Your session has expired. Please sign in again.',
  BAD_REQUEST: 'Invalid request. Please try again.',
  VALIDATION_ERROR: 'Validation failed. Please check your input.',
  SERVER_ERROR: 'Something went wrong. Please try again later.',
  UNEXPECTED: 'An unexpected error occurred. Please try again.',
  GENERIC: 'Something went wrong. Please try again.',
} as const;
