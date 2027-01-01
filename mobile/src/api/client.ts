import Constants from "expo-constants";

const devHost = Constants.expoConfig?.hostUri?.split(":")[0];
const API_URL =
  process.env.EXPO_PUBLIC_API_URL ?? `http://${devHost ?? "localhost"}:3000`;
const TIMEOUT_MS = 10_000;

export type Rate = { id: string; ratePaise: string; createdAt: string };

export type Summary = { rate: Rate | null; totalAmountPaise: string; totalGramsE4: string };

export type Quote = { rateId: string; ratePaise: string; amountPaise: string; gramsE4: string };

export type Booking = {
  id: string;
  amountPaise: string;
  ratePaise: string;
  gramsE4: string;
  createdAt: string;
};

export type BookingRequest = { key: string; amountPaise: string; rateId: string };

export class ApiError extends Error {
  constructor(
    message: string,
    readonly rejected: boolean,
    readonly code?: string,
    readonly quote?: Quote,
  ) {
    super(message);
  }
}

async function request<T>(path: string, options: RequestInit = {}): Promise<T> {
  const controller = new AbortController();
  const timer = setTimeout(() => controller.abort(), TIMEOUT_MS);

  try {
    const response = await fetch(API_URL + path, { ...options, signal: controller.signal });
    const body = await response.json();

    if (!response.ok) {
      const rejected = response.status >= 400 && response.status < 500;
      throw new ApiError(body.error.message, rejected, body.error.code, body.error.quote);
    }

    return body as T;
  } catch (error) {
    if (error instanceof ApiError) throw error;
    throw new ApiError('Could not reach the shop. Check your connection.', false);
  } finally {
    clearTimeout(timer);
  }
}

export const getSummary = () => request<Summary>('/summary');

export const getQuote = (amountPaise: string) => request<Quote>(`/quote?amountPaise=${amountPaise}`);

export const getBookings = async () => (await request<{ bookings: Booking[] }>('/bookings')).bookings;

export const createBooking = async ({ key, amountPaise, rateId }: BookingRequest) => {
  const body = await request<{ booking: Booking }>('/bookings', {
    method: 'POST',
    headers: { 'Content-Type': 'application/json', 'Idempotency-Key': key },
    body: JSON.stringify({ amountPaise, rateId }),
  });
  return body.booking;
};
