import { Router } from 'express';
import { z } from 'zod';
import { amountPaise, parse } from '../lib/validation.ts';
import { buildQuote } from '../services/bookings.ts';
import { getCurrentRate } from '../services/rates.ts';

export const quoteRouter = Router();

const query = z.object({ amountPaise });

quoteRouter.get('/', async (request, response) => {
  const input = parse(query, request.query);
  response.json(buildQuote(input.amountPaise, await getCurrentRate()));
});
