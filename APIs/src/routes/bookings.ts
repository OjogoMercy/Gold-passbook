import { Router } from 'express';
import { z } from 'zod';
import { amountPaise, idempotencyKey, parse, rateId } from '../lib/validation.ts';
import { createBooking, listBookings } from '../services/bookings.ts';

export const bookingsRouter = Router();

const body = z.object({ amountPaise, rateId }, 'A JSON body is required');

bookingsRouter.get('/', async (_request, response) => {
  response.json({ bookings: await listBookings() });
});

bookingsRouter.post('/', async (request, response) => {
  const key = parse(idempotencyKey, request.get('Idempotency-Key'));
  const input = parse(body, request.body);
  const { booking, created } = await createBooking({ key, ...input });

  response.status(created ? 201 : 200).json({ booking });
});
