import { Effect } from 'effect';

import {
  ERROR_MESSAGES,
  HTTP_TIMEOUT_MS,
  HTTP_STATUS,
} from '@packages/constants';
import { getAccessToken, isLoggingOut } from '@packages/utils';

import {
  NetworkError,
  UnexpectedError,
  UnauthorizedError,
  BadRequestError,
  ConflictError,
  ValidationError,
} from './errors';

import {
  handleUnauthorized,
  handleBadRequest,
  handleConflict,
  handleValidationError,
  handleServerError,
  handleUnexpectedStatus,
} from './handlers';

export interface RequestOptions {
  headers?: Record<string, string>;
  skipAuth?: boolean;
}

export type HttpClientError =
  | NetworkError
  | UnauthorizedError
  | BadRequestError
  | ConflictError
  | ValidationError
  | UnexpectedError;

export interface HTTPInstance {
  readonly get: (
    endpoint: string,
    options?: RequestOptions,
  ) => Effect.Effect<Response, HttpClientError, never>;

  readonly post: (
    endpoint: string,
    body: unknown,
    options?: RequestOptions,
  ) => Effect.Effect<Response, HttpClientError, never>;

  readonly put: (
    endpoint: string,
    body: unknown,
    options?: RequestOptions,
  ) => Effect.Effect<Response, HttpClientError, never>;

  readonly patch: (
    endpoint: string,
    body: unknown,
    options?: RequestOptions,
  ) => Effect.Effect<Response, HttpClientError, never>;

  readonly delete: (
    endpoint: string,
    options?: RequestOptions,
  ) => Effect.Effect<Response, HttpClientError, never>;
}

export const createHTTPInstance = (
  baseURL: string,
  instanceDefaults?: Pick<RequestOptions, 'skipAuth'>,
): HTTPInstance => {
  const request = (
    method: string,
    endpoint: string,
    body?: unknown,
    options?: RequestOptions,
  ): Effect.Effect<Response, HttpClientError, never> =>
    Effect.gen(function* () {
      const url = `${baseURL}${endpoint}`;

      const defaultHeaders: Record<string, string> = {
        'Content-Type': 'application/json',
      };

      const skipAuth = options?.skipAuth ?? instanceDefaults?.skipAuth ?? false;
      const token = getAccessToken();

      if (token) {
        defaultHeaders['Authorization'] = `Bearer ${token}`;
      } else if (!skipAuth && isLoggingOut()) {
        return yield* Effect.fail(
          new UnauthorizedError({ message: 'No auth token' }),
        );
      }

      const headers: Record<string, string> = {
        ...defaultHeaders,
        ...options?.headers,
      };

      const controller = new AbortController();
      const timeoutId = setTimeout(() => controller.abort(), HTTP_TIMEOUT_MS);

      const fetchEffect = Effect.tryPromise({
        try: () =>
          fetch(url, {
            method,
            headers,
            body: body !== undefined ? JSON.stringify(body) : undefined,
            signal: controller.signal,
          }),
        catch: (error) => {
          clearTimeout(timeoutId);

          if (error instanceof Error && error.name === 'AbortError') {
            return new NetworkError({ message: ERROR_MESSAGES.TIMEOUT });
          }

          return new NetworkError({ message: ERROR_MESSAGES.NETWORK_ERROR });
        },
      });

      const response = yield* fetchEffect;
      clearTimeout(timeoutId);

      if (response.ok) return response;

      switch (response.status) {
        case HTTP_STATUS.BAD_REQUEST:
          return yield* handleBadRequest(response);

        case HTTP_STATUS.UNAUTHORIZED:
          return yield* handleUnauthorized(response);

        case HTTP_STATUS.CONFLICT:
          return yield* handleConflict(response);

        case HTTP_STATUS.UNPROCESSABLE:
          return yield* handleValidationError(response);

        default:
          return response.status >= HTTP_STATUS.SERVER_ERROR_MIN
            ? yield* handleServerError(response)
            : yield* handleUnexpectedStatus(response);
      }
    });

  return {
    get: (endpoint, options) => request('GET', endpoint, undefined, options),
    post: (endpoint, body, options) => request('POST', endpoint, body, options),
    put: (endpoint, body, options) => request('PUT', endpoint, body, options),
    patch: (endpoint, body, options) =>
      request('PATCH', endpoint, body, options),
    delete: (endpoint, options) =>
      request('DELETE', endpoint, undefined, options),
  };
};
