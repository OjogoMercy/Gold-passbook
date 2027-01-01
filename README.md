# Gold Booking Passbook

- `APIs/`: Node.js, Express and PostgreSQL
- `mobile/`: Expo and React Native

You need Node.js 22.13 or newer, a PostgreSQL database (13 or newer), and Expo Go for SDK 57 on a phone or emulator.

## API

I used one free [Neon](https://neon.com) PostgreSQL database. Any PostgreSQL database works:

```bash
cd APIs
npm install
```

Then create `APIs/.env` with these variables:

| Variable | Required | Value |
|---|---|---|
| `DATABASE_URL` | yes | PostgreSQL connection string. On Neon, the pooled one. |
| `DATABASE_URL_UNPOOLED` | with a pooled `DATABASE_URL` | Direct connection string, used by the tests. |
| `PORT` | no | API port. Defaults to `3000`. |

```
DATABASE_URL=postgresql://USER:PASSWORD@HOST/DATABASE?sslmode=verify-full
DATABASE_URL_UNPOOLED=postgresql://USER:PASSWORD@DIRECT_HOST/DATABASE?sslmode=verify-full
```

For PostgreSQL on your own computer, one line is enough:

```
DATABASE_URL=postgresql://postgres:PASSWORD@localhost:5432/gold_booking
```

Create the tables and start the API:

```bash
npm run db:setup
npm run dev
```

## Tests

```bash
cd APIs
npm test
```

The API tests use the same database but work inside their own `booking_test` schema, which they create and drop.

To clear all bookings and rates, run this in your SQL editor, then `npm run db:setup`:

```sql
TRUNCATE bookings, gold_rates, customers RESTART IDENTITY;
```

## Mobile

```bash
cd mobile
npm install
npm start
```

The app reads one optional variable from `mobile/.env`:

| Variable | Value |
|---|---|
| `EXPO_PUBLIC_API_URL` | API address. Defaults to port `3000` on the computer running Expo. |

Over Wi-Fi no setting is needed: put the phone on the same network as your computer. The app runs on Expo SDK 57.

On an Android device over USB, run `adb reverse tcp:3000 tcp:3000` so the app can reach the API.

## Changing the rate

Rates are in paise per gram. This sets ₹12,000:

```bash
curl -X POST http://localhost:3000/rates -H "Content-Type: application/json" -d '{"ratePaise":"1200000"}'
```

In PowerShell:

```powershell
Invoke-RestMethod -Method Post -Uri http://localhost:3000/rates -ContentType "application/json" -Body '{"ratePaise":"1200000"}'
```

## API reference

Money is sent as paise and gold as ten-thousandths of a gram, both as strings.

| Endpoint | Input | Returns |
|---|---|---|
| `GET /summary` | | current rate, total paid, total gold |
| `GET /quote` | `amountPaise` | grams at the current rate, with `rateId` |
| `POST /bookings` | `amountPaise`, `rateId`, `Idempotency-Key` header | `201` new, `200` repeat, `409` rate changed |
| `GET /bookings` | | bookings, newest first |
| `POST /rates` | `ratePaise` | the new rate |

## Database schema

[APIs/src/db/schema.sql](APIs/src/db/schema.sql)
"# Gold-passbook" 
