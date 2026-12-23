/** Рубли из формы → целые копейки. */
export function parseRublesInput(raw) {
  const normalized = String(raw ?? '').trim().replace(/\s/g, '').replace(',', '.');
  if (!normalized) return { kopeks: null, error: 'empty' };

  const match = /^(\d+)(?:\.(\d+))?$/.exec(normalized);
  if (!match) return { kopeks: null, error: 'number' };

  const fraction = match[2] || '';
  if (fraction.length > 2) return { kopeks: null, error: 'precision' };

  const kopeks = Number(match[1]) * 100 + Number(fraction.padEnd(2, '0'));
  if (!Number.isSafeInteger(kopeks)) return { kopeks: null, error: 'number' };

  return { kopeks, error: null };
}

export function kopeksToRublesInput(kopeks) {
  const value = Number(kopeks) / 100;
  return value.toFixed(2).replace('.', ',');
}

export function formatMoney(kopeks) {
  const value = Number(kopeks) / 100;
  return new Intl.NumberFormat('ru-RU', {
    style: 'currency',
    currency: 'RUB',
    minimumFractionDigits: value % 1 === 0 ? 0 : 2,
    maximumFractionDigits: 2,
  }).format(value);
}

export function formatMoneySigned(kopeks) {
  return `– ${formatMoney(kopeks).replace(/\s?₽/, '').trim()} ₽`;
}
