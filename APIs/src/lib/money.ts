export const MIN_AMOUNT_PAISE = 25_000n;
export const MAX_AMOUNT_PAISE = 100_000_000n;
export const MIN_RATE_PAISE = 100_000n;
export const MAX_RATE_PAISE = 10_000_000n;

const E4_PER_GRAM = 10_000n;

export function gramsE4(amountPaise: bigint, ratePaise: bigint): bigint {
  return (amountPaise * E4_PER_GRAM) / ratePaise;
}
