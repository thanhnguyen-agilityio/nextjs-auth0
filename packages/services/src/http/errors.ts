import { Data } from 'effect';

export class NetworkError extends Data.TaggedError('NetworkError')<{
  readonly message: string;
}> {}

export class UnexpectedError extends Data.TaggedError('UnexpectedError')<{
  readonly status: number;
  readonly message: string;
  readonly code?: string;
}> {}

export class UnauthorizedError extends Data.TaggedError('UnauthorizedError')<{
  readonly message: string;
}> {}

export class BadRequestError extends Data.TaggedError('BadRequestError')<{
  readonly message: string;
}> {}

export class ConflictError extends Data.TaggedError('ConflictError')<{
  readonly message: string;
}> {}

export class ValidationError extends Data.TaggedError('ValidationError')<{
  readonly message: string;
}> {}

export class ParseError extends Data.TaggedError('ParseError')<{
  readonly message: string;
  readonly cause: unknown;
}> {}

export type HttpErrorTag =
  | NetworkError['_tag']
  | UnauthorizedError['_tag']
  | BadRequestError['_tag']
  | ConflictError['_tag']
  | ValidationError['_tag']
  | UnexpectedError['_tag']
  | ParseError['_tag'];

const isObject = (val: unknown): val is Record<string, unknown> =>
  typeof val === 'object' && val !== null;

const hasTag = (val: unknown, tag: string): boolean =>
  isObject(val) && '_tag' in val && val._tag === tag;

const unwrapError = (error: unknown): unknown => {
  if (!isObject(error)) return error;

  for (const sym of Object.getOwnPropertySymbols(error)) {
    if (sym.description?.includes('Cause')) {
      const cause = (error as Record<symbol, unknown>)[sym];

      if (hasTag(cause, 'Fail') && isObject(cause) && 'error' in cause) {
        return cause.error;
      }
    }
  }

  return error;
};

export const isNotFoundError = (error: unknown): boolean => {
  const inner = unwrapError(error);

  return (
    (inner instanceof UnexpectedError || hasTag(inner, 'UnexpectedError')) &&
    isObject(inner) &&
    inner.status === 404
  );
};

export const isUnauthorizedError = (
  error: unknown,
): error is UnauthorizedError => {
  const inner = unwrapError(error);

  return (
    inner instanceof UnauthorizedError ||
    hasTag(inner, 'UnauthorizedError') ||
    String(error).includes('UnauthorizedError')
  );
};

export const isNetworkError = (error: unknown): error is NetworkError => {
  const inner = unwrapError(error);

  return (
    inner instanceof NetworkError ||
    hasTag(inner, 'NetworkError') ||
    String(error).includes('NetworkError')
  );
};

export const isValidationError = (error: unknown): error is ValidationError => {
  const inner = unwrapError(error);

  return (
    inner instanceof ValidationError ||
    hasTag(inner, 'ValidationError') ||
    String(error).includes('ValidationError')
  );
};

const isEffectTypedError = (error: unknown): boolean => {
  if (!isObject(error)) return false;

  for (const sym of Object.getOwnPropertySymbols(error)) {
    if (sym.description?.includes('Cause')) {
      return hasTag((error as Record<symbol, unknown>)[sym], 'Fail');
    }
  }

  return false;
};

const REPORTABLE_ERROR_TAGS = new Set<string>([
  'ParseError',
  'CreateSessionError',
  'DestroySessionError',
]);

export const is4xxError = (error: unknown): boolean => {
  if (!isEffectTypedError(error)) return false;

  const inner = unwrapError(error);

  if (isObject(inner)) {
    if (typeof inner._tag === 'string' && REPORTABLE_ERROR_TAGS.has(inner._tag))
      return false;

    if (
      hasTag(inner, 'UnexpectedError') &&
      typeof inner.status === 'number' &&
      inner.status >= 500
    )
      return false;
  }

  return true;
};
