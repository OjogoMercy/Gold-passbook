import { z } from 'zod';
import { HttpError } from './errors.ts';
import { MAX_AMOUNT_PAISE, MAX_RATE_PAISE, MIN_AMOUNT_PAISE, MIN_RATE_PAISE } from './money.ts';

const integerString = z
  .string('Must be a whole number sent as a string')
  .regex(/^\d{1,12}$/, 'Must be a whole number sent as a string')
  .transform((value) => BigInt(value));

export const amountPaise = integerString.pipe(
  z
    .bigint()
    .min(MIN_AMOUNT_PAISE, 'The minimum booking is ₹250')
    .max(MAX_AMOUNT_PAISE, 'The maximum booking is ₹10,00,000'),
);

export const ratePaise = integerString.pipe(
  z
    .bigint()
    .min(MIN_RATE_PAISE, 'Rate must be at least ₹1,000 per gram, in paise')
    .max(MAX_RATE_PAISE, 'Rate must be at most ₹1,00,000 per gram, in paise'),
);

export const rateId = z.string().regex(/^\d{1,18}$/, 'Invalid rateId');

export const idempotencyKey = z.uuid('Idempotency-Key header must be a UUID');

export function parse<T>(schema: z.ZodType<T>, input: unknown): T {
  const result = schema.safeParse(input);

  if (!result.success) {
    throw new HttpError(400, 'INVALID_REQUEST', result.error.issues[0].message);
  }

  return result.data;
}
