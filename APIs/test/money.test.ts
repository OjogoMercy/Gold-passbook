import { describe, expect, it } from 'vitest';
import { gramsE4 } from '../src/lib/money.ts';

describe('gramsE4', () => {
  it('matches both example bookings and their total', () => {
    const first = gramsE4(25_000n, 1_155_000n);
    const second = gramsE4(100_000n, 1_200_000n);

    expect(first).toBe(216n);
    expect(second).toBe(833n);
    expect(first + second).toBe(1049n);
  });

  it('rounds down, never up', () => {
    expect(gramsE4(119_999n, 1_200_000n)).toBe(999n);
    expect(gramsE4(120_000n, 1_200_000n)).toBe(1000n);
  });
});
