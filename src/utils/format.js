import { MONTH_NAMES } from '../constants';

export function formatDateLabel(isoDate, todayIso = toIsoDate(new Date())) {
  if (!isoDate) return '';
  if (isoDate === todayIso) return 'Сегодня';

  const yesterday = new Date(`${todayIso}T12:00:00`);
  yesterday.setDate(yesterday.getDate() - 1);
  if (isoDate === toIsoDate(yesterday)) return 'Вчера';

  const date = new Date(`${isoDate}T12:00:00`);
  return date.toLocaleDateString('ru-RU', {
    day: 'numeric',
    month: 'long',
  });
}

export function toIsoDate(date) {
  const year = date.getFullYear();
  const month = String(date.getMonth() + 1).padStart(2, '0');
  const day = String(date.getDate()).padStart(2, '0');
  return `${year}-${month}-${day}`;
}

export function monthKeyFromIso(isoDate) {
  return isoDate.slice(0, 7);
}

export function formatMonthLabel(monthKey) {
  if (!monthKey) return 'Все месяцы';
  const [year, month] = monthKey.split('-').map(Number);
  return `${MONTH_NAMES[month - 1]} ${year}`;
}

export function currentMonthKey(date = new Date()) {
  return `${date.getFullYear()}-${String(date.getMonth() + 1).padStart(2, '0')}`;
}

export function letterFromComment(comment, category) {
  const source = (comment || category || '?').trim();
  return source.charAt(0).toUpperCase();
}

export function isValidIsoDate(value) {
  if (!/^\d{4}-\d{2}-\d{2}$/.test(value)) return false;
  const [y, m, d] = value.split('-').map(Number);
  const date = new Date(y, m - 1, d);
  return (
    date.getFullYear() === y &&
    date.getMonth() === m - 1 &&
    date.getDate() === d
  );
}
