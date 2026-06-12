import { Effect, pipe } from 'effect';

import { ERROR_MESSAGES } from '@packages/constants';

import {
  BadRequestError,
  ConflictError,
  UnauthorizedError,
  UnexpectedError,
  ValidationError,
} from './errors';
import { decodeResponse } from './decoder';
import { ErrorResponseSchema, ValidationErrorBodySchema } from './schemas';

export const handleUnauthorized = (
  response: Response,
): Effect.Effect<never, UnauthorizedError, never> =>
  pipe(
    decodeResponse(ErrorResponseSchema)(response),
    Effect.catchAll(() =>
      Effect.succeed({
        message: ERROR_MESSAGES.UNAUTHORIZED,
        detail: undefined,
        error: undefined,
      }),
    ),
    Effect.flatMap((body) =>
      Effect.fail(
        new UnauthorizedError({
          message: body.message ?? body.detail ?? ERROR_MESSAGES.UNAUTHORIZED,
        }),
      ),
    ),
  );

export const handleBadRequest = (
  response: Response,
): Effect.Effect<never, BadRequestError, never> =>
  pipe(
    decodeResponse(ErrorResponseSchema)(response),
    Effect.catchAll(() =>
      Effect.succeed({
        message: ERROR_MESSAGES.BAD_REQUEST,
        detail: undefined,
        error: undefined,
      }),
    ),
    Effect.flatMap((body) =>
      Effect.fail(
        new BadRequestError({
          message: body.message ?? body.detail ?? ERROR_MESSAGES.BAD_REQUEST,
        }),
      ),
    ),
  );

export const handleConflict = (
  response: Response,
): Effect.Effect<never, ConflictError, never> =>
  pipe(
    decodeResponse(ErrorResponseSchema)(response),
    Effect.catchAll(() =>
      Effect.succeed({
        message: ERROR_MESSAGES.UNEXPECTED,
        detail: undefined,
        error: undefined,
      }),
    ),
    Effect.flatMap((body) =>
      Effect.fail(
        new ConflictError({
          message: body.message ?? body.detail ?? ERROR_MESSAGES.UNEXPECTED,
        }),
      ),
    ),
  );

export const handleValidationError = (
  response: Response,
): Effect.Effect<never, ValidationError, never> =>
  pipe(
    decodeResponse(ValidationErrorBodySchema)(response.clone()),
    Effect.map(
      (body) => body.detail[0]?.msg ?? ERROR_MESSAGES.VALIDATION_ERROR,
    ),
    Effect.catchAll(() =>
      pipe(
        decodeResponse(ErrorResponseSchema)(response),
        Effect.map(
          (body) =>
            body.message ?? body.detail ?? ERROR_MESSAGES.VALIDATION_ERROR,
        ),
        Effect.catchAll(() => Effect.succeed(ERROR_MESSAGES.VALIDATION_ERROR)),
      ),
    ),
    Effect.flatMap((message) => Effect.fail(new ValidationError({ message }))),
  );

export const handleServerError = (
  response: Response,
): Effect.Effect<never, UnexpectedError, never> =>
  pipe(
    decodeResponse(ErrorResponseSchema)(response),
    Effect.catchAll(() =>
      Effect.succeed({
        message: ERROR_MESSAGES.SERVER_ERROR,
        detail: undefined,
        error: undefined,
      }),
    ),
    Effect.flatMap((body) =>
      Effect.fail(
        new UnexpectedError({
          status: response.status,
          message: body.message ?? body.detail ?? ERROR_MESSAGES.SERVER_ERROR,
        }),
      ),
    ),
  );

export const handleUnexpectedStatus = (
  response: Response,
): Effect.Effect<never, UnexpectedError, never> =>
  pipe(
    decodeResponse(ErrorResponseSchema)(response),
    Effect.catchAll(() =>
      Effect.succeed({
        message: ERROR_MESSAGES.UNEXPECTED,
        detail: undefined,
        error: undefined,
      }),
    ),
    Effect.flatMap((body) =>
      Effect.fail(
        new UnexpectedError({
          status: response.status,
          message: body.message ?? body.detail ?? ERROR_MESSAGES.UNEXPECTED,
          code: body.error,
        }),
      ),
    ),
  );
