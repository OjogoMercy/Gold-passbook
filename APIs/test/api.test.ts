import { randomUUID } from 'node:crypto';
import { readFile } from 'node:fs/promises';
import type { Server } from 'node:http';
import type { AddressInfo } from 'node:net';
import { afterAll, beforeAll, beforeEach, describe, expect, it } from 'vitest';

const databaseUrl = process.env.DATABASE_URL_UNPOOLED ?? process.env.DATABASE_URL;
const testSchema = 'booking_test';

describe.skipIf(!databaseUrl)('booking API', () => {
  let server: Server;
  let baseUrl: string;
  let pool: typeof import('../src/db/pool.ts').pool;

  const sql = (file: string) => readFile(new URL(`../src/db/${file}`, import.meta.url), 'utf8');

  beforeAll(async () => {
    const url = new URL(databaseUrl!);
    url.searchParams.set('options', `-c search_path=${testSchema}`);
    process.env.DATABASE_URL = url.toString();
    const { app } = await import('../src/app.ts');
    ({ pool } = await import('../src/db/pool.ts'));
    server = app.listen(0);
    baseUrl = `http://localhost:${(server.address() as AddressInfo).port}`;
  });

  beforeEach(async () => {
    await pool.query(`DROP SCHEMA IF EXISTS ${testSchema} CASCADE; CREATE SCHEMA ${testSchema}`);
    const { rows } = await pool.query('SELECT current_schema() AS name');
    if (rows[0].name !== testSchema) {
      throw new Error('Tests need a direct (not pooled) database connection');
    }
    await pool.query(await sql('schema.sql'));
    await pool.query(await sql('seed.sql'));
  });

  afterAll(async () => {
    server.close();
    await pool.query(`DROP SCHEMA IF EXISTS ${testSchema} CASCADE`);
    await pool.end();
  });

  async function call(path: string, body?: object, headers: Record<string, string> = {}) {
    const response = await fetch(baseUrl + path, {
      method: body ? 'POST' : 'GET',
      headers: { 'Content-Type': 'application/json', ...headers },
      body: body && JSON.stringify(body),
    });
    return { status: response.status, body: await response.json() };
  }

  const quote = async (amountPaise: string) => (await call(`/quote?amountPaise=${amountPaise}`)).body;

  const book = (amountPaise: string, rateId: string, key: string = randomUUID()) =>
    call('/bookings', { amountPaise, rateId }, { 'Idempotency-Key': key });

  it('records both example bookings and keeps the old rate', async () => {
    await book('25000', (await quote('25000')).rateId);
    await call('/rates', { ratePaise: '1200000' });
    await book('100000', (await quote('100000')).rateId);

    const summary = (await call('/summary')).body;
    expect(summary.totalAmountPaise).toBe('125000');
    expect(summary.totalGramsE4).toBe('1049');

    const { bookings } = (await call('/bookings')).body;
    expect(bookings.map((b: { ratePaise: string }) => b.ratePaise)).toEqual(['1200000', '1155000']);
    expect(bookings.map((b: { gramsE4: string }) => b.gramsE4)).toEqual(['833', '216']);
  });

  it('creates one booking for ten simultaneous requests with the same key', async () => {
    const { rateId } = await quote('25000');
    const key = randomUUID();

    const results = await Promise.all(Array.from({ length: 10 }, () => book('25000', rateId, key)));

    expect(results.filter((r) => r.status === 201)).toHaveLength(1);
    expect(results.filter((r) => r.status === 200)).toHaveLength(9);
    expect(new Set(results.map((r) => r.body.booking.id)).size).toBe(1);
    expect((await call('/bookings')).body.bookings).toHaveLength(1);
  });

  it('returns the original booking when retried after a rate change', async () => {
    const { rateId } = await quote('25000');
    const key = randomUUID();
    const first = await book('25000', rateId, key);
    await call('/rates', { ratePaise: '1200000' });

    const retry = await book('25000', rateId, key);

    expect(retry.status).toBe(200);
    expect(retry.body.booking).toEqual(first.body.booking);
  });

  it('asks to confirm again when the rate is stale', async () => {
    const { rateId } = await quote('100000');
    await call('/rates', { ratePaise: '1200000' });

    const result = await book('100000', rateId);

    expect(result.status).toBe(409);
    expect(result.body.error.code).toBe('RATE_CHANGED');
    expect(result.body.error.quote.gramsE4).toBe('833');
    expect((await call('/bookings')).body.bookings).toHaveLength(0);
  });

  it('rejects a key reused with a different amount', async () => {
    const { rateId } = await quote('25000');
    const key = randomUUID();
    await book('25000', rateId, key);

    expect((await book('30000', rateId, key)).status).toBe(422);
  });

  it('enforces the amount limits', async () => {
    const { rateId } = await quote('25000');

    expect((await book('24999', rateId)).status).toBe(400);
    expect((await book('100000001', rateId)).status).toBe(400);
    expect((await book('250.5', rateId)).status).toBe(400);
    expect((await book('25000', rateId)).status).toBe(201);
  });
});
