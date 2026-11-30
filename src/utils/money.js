/** Convert rubles string/number to integer kopecks. Returns null if invalid. */
export function rublesToKopeks(raw) {
  if (raw === null || raw === undefined) return null;
  const normalized = String(raw).trim().replace(/\s/g, '').replace(',', '.');
  if (!normalized) return null;
  if (!/^\d+(\.\d{1,2})?$/.test(normalized)) return null;
  const [rubPart, kopPart = ''] = normalized.split('.');
  const rubles = Number(rubPart);
  const kopeks = Number((kopPart + '00').slice(0, 2));
  if (!Number.isFinite(rubles) || !Number.isFinite(kopeks)) return null;
  return rubles * 100 + kopeks;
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
