import { Effect, Schema } from 'effect';

import { ERROR_MESSAGES, isDevelopment } from '@packages/constants';

import { ParseError } from './errors';

export const decodeResponse =
  <A>(schema: Schema.Schema<A>) =>
  (response: Response): Effect.Effect<A, ParseError, never> =>
    Effect.gen(function* () {
      let body: unknown;

      yield* Effect.tryPromise({
        try: async () => {
          body = await response.json();
        },
        catch: (error) => {
          if (isDevelopment) {
            console.error('[ParseError] Failed to parse response body:', error);
          }

          return new ParseError({
            message: ERROR_MESSAGES.UNEXPECTED,
            cause: error,
          });
        },
      });

      const result = yield* Schema.decodeUnknown(schema)(body).pipe(
        Effect.mapError((error) => {
          if (isDevelopment) {
            console.error('[ParseError] Schema decode failed:', error.message);
          }

          return new ParseError({
            message: ERROR_MESSAGES.UNEXPECTED,
            cause: error,
          });
        }),
      );

      return result;
    });
