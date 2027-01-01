CREATE TABLE IF NOT EXISTS customers (
  id INTEGER PRIMARY KEY,
  name TEXT NOT NULL
);

CREATE TABLE IF NOT EXISTS gold_rates (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  rate_paise BIGINT NOT NULL CHECK (rate_paise > 0),
  created_at TIMESTAMPTZ NOT NULL DEFAULT now()
);

CREATE TABLE IF NOT EXISTS bookings (
  id BIGINT GENERATED ALWAYS AS IDENTITY PRIMARY KEY,
  customer_id INTEGER NOT NULL REFERENCES customers (id),
  amount_paise BIGINT NOT NULL CHECK (amount_paise >= 25000),
  rate_paise BIGINT NOT NULL CHECK (rate_paise > 0),
  grams_e4 BIGINT NOT NULL CHECK (grams_e4 > 0),
  idempotency_key UUID NOT NULL,
  created_at TIMESTAMPTZ NOT NULL DEFAULT now(),
  UNIQUE (customer_id, idempotency_key)
);

CREATE INDEX IF NOT EXISTS bookings_customer_newest ON bookings (customer_id, id DESC);
