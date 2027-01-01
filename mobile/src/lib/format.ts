const MIN_AMOUNT_PAISE = 25_000;
const MAX_AMOUNT_PAISE = 100_000_000;

function groupIndian(digits: string) {
  const head = digits.slice(0, -3);
  const tail = digits.slice(-3);
  return head ? `${head.replace(/\B(?=(\d{2})+$)/g, ',')},${tail}` : tail;
}

export function formatRupees(paise: string) {
  const padded = paise.padStart(3, '0');
  const fraction = padded.slice(-2);
  const rupees = `₹${groupIndian(padded.slice(0, -2))}`;
  return fraction === '00' ? rupees : `${rupees}.${fraction}`;
}

export function formatGrams(gramsE4: string) {
  const padded = gramsE4.padStart(5, '0');
  return `${padded.slice(0, -4)}.${padded.slice(-4)} g`;
}

export function formatDate(iso: string) {
  return new Date(iso).toLocaleString('en-IN', {
    day: 'numeric',
    month: 'short',
    year: 'numeric',
    hour: 'numeric',
    minute: '2-digit',
  });
}

export function parseRupees(text: string) {
  const match = /^(\d+)(?:\.(\d{0,2}))?$/.exec(text);
  if (!match) return null;

  const [, rupees, fraction = ''] = match;
  return Number(rupees + fraction.padEnd(2, '0'));
}

export function amountError(paise: number | null) {
  if (paise === null) return 'Enter an amount in rupees';
  if (paise < MIN_AMOUNT_PAISE) return 'The minimum booking is ₹250';
  if (paise > MAX_AMOUNT_PAISE) return 'The maximum booking is ₹10,00,000';
  return null;
}
