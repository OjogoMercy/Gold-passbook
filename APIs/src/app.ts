import express from 'express';
import { handleError, notFound } from './middleware.ts';
import { bookingsRouter } from './routes/bookings.ts';
import { quoteRouter } from './routes/quote.ts';
import { ratesRouter } from './routes/rates.ts';
import { summaryRouter } from './routes/summary.ts';

export const app = express();

app.use(express.json());

app.get('/health', (_request, response) => {
  response.json({ status: 'ok' });
});

app.use('/summary', summaryRouter);
app.use('/quote', quoteRouter);
app.use('/bookings', bookingsRouter);
app.use('/rates', ratesRouter);

app.use(notFound);
app.use(handleError);
