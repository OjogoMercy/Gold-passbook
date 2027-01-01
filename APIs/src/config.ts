const databaseUrl = process.env.DATABASE_URL;

if (!databaseUrl) {
  throw new Error('DATABASE_URL is not set');
}

export const config = {
  databaseUrl: databaseUrl.replace('sslmode=require', 'sslmode=verify-full'),
  port: Number(process.env.PORT ?? 3000),
  customerId: 1,
};
