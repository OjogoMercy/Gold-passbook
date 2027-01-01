import { Router } from 'express';
import { getTotals } from '../services/bookings.ts';
import { findCurrentRate } from '../services/rates.ts';

export const summaryRouter = Router();

summaryRouter.get('/', async (_request, response) => {
  const [rate, totals] = await Promise.all([findCurrentRate(), getTotals()]);
  response.json({ rate, ...totals });
});
