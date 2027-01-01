import { Router } from 'express';
import { z } from 'zod';
import { parse, ratePaise } from '../lib/validation.ts';
import { addRate } from '../services/rates.ts';

export const ratesRouter = Router();

const body = z.object({ ratePaise }, 'A JSON body is required');

ratesRouter.post('/', async (request, response) => {
  const input = parse(body, request.body);
  response.status(201).json({ rate: await addRate(input.ratePaise) });
});
