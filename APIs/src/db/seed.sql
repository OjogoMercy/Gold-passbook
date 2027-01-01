INSERT INTO customers (id, name)
VALUES (1, 'Demo Customer')
ON CONFLICT (id) DO NOTHING;

INSERT INTO gold_rates (rate_paise)
SELECT 1155000
WHERE NOT EXISTS (SELECT 1 FROM gold_rates);
