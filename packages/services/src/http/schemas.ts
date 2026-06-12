import { Schema } from 'effect';

export const ErrorResponseSchema = Schema.Struct({
  error: Schema.optional(Schema.String),
  message: Schema.optional(Schema.String),
  detail: Schema.optional(Schema.String),
});

export type ErrorResponse = Schema.Schema.Type<typeof ErrorResponseSchema>;

export const ValidationErrorDetailSchema = Schema.Struct({
  msg: Schema.String,
});

export const ValidationErrorBodySchema = Schema.Struct({
  detail: Schema.Array(ValidationErrorDetailSchema),
});

export type ValidationErrorBody = Schema.Schema.Type<
  typeof ValidationErrorBodySchema
>;
