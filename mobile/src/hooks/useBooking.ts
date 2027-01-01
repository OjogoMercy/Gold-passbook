import { randomUUID } from "expo-crypto";
import { useEffect, useRef, useState } from "react";
import {
  ApiError,
  createBooking,
  getQuote,
  type Booking,
  type BookingRequest,
  type Quote,
} from "../api/client";
import { amountError, parseRupees } from "../lib/format";
import {
  clearPending,
  loadPending,
  savePending,
} from "../lib/pendingBooking";

const QUOTE_DELAY_MS = 300;

export function useBooking() {
  const [text, setText] = useState("");
  const [quote, setQuote] = useState<Quote>();
  const [quoteError, setQuoteError] = useState<string>();
  const [quoteAttempt, setQuoteAttempt] = useState(0);
  const [pending, setPending] = useState<BookingRequest | null>();
  const [submitting, setSubmitting] = useState(false);
  const [message, setMessage] = useState<string>();
  const [booking, setBooking] = useState<Booking>();
  const keyRef = useRef<string | null>(null);
  const busyRef = useRef(false);

  const paise = parseRupees(text);
  const inputError = amountError(paise);
  const amountPaise = inputError ? null : String(paise);
  const currentQuote =
    quote && quote.amountPaise === amountPaise ? quote : undefined;

  useEffect(() => {
    loadPending()
      .catch(() => null)
      .then((saved) => {
        if (saved) keyRef.current = saved.key;
        setPending(saved);
      });
  }, []);

  useEffect(() => {
    setQuoteError(undefined);
    if (!amountPaise) return;

    let cancelled = false;
    const timer = setTimeout(() => {
      getQuote(amountPaise).then(
        (result) => !cancelled && setQuote(result),
        (error: Error) => !cancelled && setQuoteError(error.message),
      );
    }, QUOTE_DELAY_MS);

    return () => {
      cancelled = true;
      clearTimeout(timer);
    };
  }, [amountPaise, quoteAttempt]);

  function changeAmount(value: string) {
    keyRef.current = null;
    setMessage(undefined);
    setText(value.replace(/[,\s]/g, ""));
  }

  async function submit(attempt: BookingRequest) {
    if (busyRef.current) return;
    busyRef.current = true;
    setSubmitting(true);
    setMessage(undefined);

    try {
      await savePending(attempt);
    } catch {
      setMessage(
        "Could not prepare the booking on this phone. Please try again.",
      );
      setSubmitting(false);
      busyRef.current = false;
      return;
    }

    try {
      const result = await createBooking(attempt);
      await clearPending().catch(() => {});
      setPending(null);
      setBooking(result);
    } catch (error) {
      if (error instanceof ApiError && error.rejected) {
        await clearPending().catch(() => {});
        setPending(null);
        setText(String(Number(attempt.amountPaise) / 100));
        setMessage(error.message);

        if (error.code === "RATE_CHANGED") {
          setQuote(error.quote);
        } else {
          keyRef.current = null;
          setQuote(undefined);
          setQuoteAttempt((count) => count + 1);
        }
      } else {
        setPending(attempt);
      }
    } finally {
      setSubmitting(false);
      busyRef.current = false;
    }
  }

  function confirm() {
    if (!currentQuote) return;
    keyRef.current ??= randomUUID();
    submit({
      key: keyRef.current,
      amountPaise: currentQuote.amountPaise,
      rateId: currentQuote.rateId,
    });
  }

  return {
    text,
    changeAmount,
    inputError,
    amountPaise,
    quote: currentQuote,
    quoteError,
    retryQuote: () => setQuoteAttempt((count) => count + 1),
    pending,
    retry: () => pending && submit(pending),
    submitting,
    message,
    booking,
    confirm,
  };
}
