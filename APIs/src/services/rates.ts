import { pool } from '../db/pool.ts';
import { HttpError } from '../lib/errors.ts';

export type Rate = {
  id: string;
  ratePaise: string;
  createdAt: Date;
};

const columns = 'id, rate_paise AS "ratePaise", created_at AS "createdAt"';

export async function findCurrentRate(): Promise<Rate | null> {
  const { rows } = await pool.query<Rate>(`SELECT ${columns} FROM gold_rates ORDER BY id DESC LIMIT 1`);
  return rows[0] ?? null;
}

export async function getCurrentRate(): Promise<Rate> {
  const rate = await findCurrentRate();

  if (!rate) {
    throw new HttpError(503, 'NO_RATE', 'Today’s gold rate is not available yet');
  }

  return rate;
}

export async function addRate(ratePaise: bigint): Promise<Rate> {
  const { rows } = await pool.query<Rate>(
    `INSERT INTO gold_rates (rate_paise) VALUES ($1) RETURNING ${columns}`,
    [ratePaise.toString()],
  );
  return rows[0];
}
