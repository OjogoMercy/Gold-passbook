import { config } from '../config.ts';
import { pool } from '../db/pool.ts';
import { HttpError } from '../lib/errors.ts';
import { gramsE4 } from '../lib/money.ts';
import { getCurrentRate, type Rate } from './rates.ts';

export type Booking = {
  id: string;
  amountPaise: string;
  ratePaise: string;
  gramsE4: string;
  createdAt: Date;
};

type NewBooking = {
  key: string;
  amountPaise: bigint;
  rateId: string;
};

const columns = `
  id,
  amount_paise AS "amountPaise",
  rate_paise AS "ratePaise",
  grams_e4 AS "gramsE4",
  created_at AS "createdAt"
`;

export function buildQuote(amountPaise: bigint, rate: Rate) {
  return {
    rateId: rate.id,
    ratePaise: rate.ratePaise,
    amountPaise: amountPaise.toString(),
    gramsE4: gramsE4(amountPaise, BigInt(rate.ratePaise)).toString(),
  };
}

async function findByKey(key: string): Promise<Booking | null> {
  const { rows } = await pool.query<Booking>(
    `SELECT ${columns} FROM bookings WHERE customer_id = $1 AND idempotency_key = $2`,
    [config.customerId, key],
  );
  return rows[0] ?? null;
}

function replay(booking: Booking, amountPaise: bigint) {
  if (BigInt(booking.amountPaise) !== amountPaise) {
    throw new HttpError(422, 'KEY_REUSED', 'This request key was already used for a different amount');
  }

  return { booking, created: false };
}

export async function createBooking({ key, amountPaise, rateId }: NewBooking) {
  const existing = await findByKey(key);
  if (existing) return replay(existing, amountPaise);

  const rate = await getCurrentRate();

  if (rate.id !== rateId) {
    throw new HttpError(409, 'RATE_CHANGED', 'The gold rate changed. Check the new grams and confirm again.', {
      quote: buildQuote(amountPaise, rate),
    });
  }

  const quote = buildQuote(amountPaise, rate);
  const { rows } = await pool.query<Booking>(
    `INSERT INTO bookings (customer_id, amount_paise, rate_paise, grams_e4, idempotency_key)
     VALUES ($1, $2, $3, $4, $5)
     ON CONFLICT (customer_id, idempotency_key) DO NOTHING
     RETURNING ${columns}`,
    [config.customerId, quote.amountPaise, quote.ratePaise, quote.gramsE4, key],
  );

  if (rows[0]) return { booking: rows[0], created: true };

  return replay((await findByKey(key))!, amountPaise);
}

export async function listBookings(): Promise<Booking[]> {
  const { rows } = await pool.query<Booking>(
    `SELECT ${columns} FROM bookings WHERE customer_id = $1 ORDER BY id DESC`,
    [config.customerId],
  );
  return rows;
}

export async function getTotals() {
  const { rows } = await pool.query<{ totalAmountPaise: string; totalGramsE4: string }>(
    `SELECT
       COALESCE(SUM(amount_paise), 0)::TEXT AS "totalAmountPaise",
       COALESCE(SUM(grams_e4), 0)::TEXT AS "totalGramsE4"
     FROM bookings
     WHERE customer_id = $1`,
    [config.customerId],
  );
  return rows[0];
}
