import { STORAGE_KEY } from '../constants';

/** Читаем массив расходов из localStorage. Битый JSON → code: 'corrupt'. */
export function loadExpenses() {
  try {
    if (typeof localStorage === 'undefined') {
      return { ok: false, code: 'unavailable', items: [] };
    }

    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw === null) {
      return { ok: true, items: [], code: 'empty' }; // первый запуск — не ошибка
    }

    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) {
      return { ok: false, code: 'corrupt', items: [] };
    }

    const items = parsed.filter(isExpenseShape);
    return { ok: true, items, code: 'ok' };
  } catch {
    return { ok: false, code: 'corrupt', items: [] };
  }
}

/** Пишем массив обратно. При ошибке не показываем ложное «сохранено». */
export function saveExpenses(items) {
  try {
    if (typeof localStorage === 'undefined') {
      return { ok: false, code: 'unavailable' };
    }
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
    return { ok: true };
  } catch (error) {
    const code = error?.name === 'QuotaExceededError' ? 'quota' : 'unavailable';
    return { ok: false, code };
  }
}

export function clearStorage() {
  try {
    localStorage.removeItem(STORAGE_KEY);
    return { ok: true };
  } catch {
    return { ok: false, code: 'unavailable' };
  }
}

function isExpenseShape(item) {
  return (
    item &&
    typeof item.id === 'string' &&
    Number.isInteger(item.amountKopeks) &&
    item.amountKopeks > 0 &&
    typeof item.category === 'string' &&
    typeof item.spentAt === 'string' &&
    typeof item.comment === 'string'
  );
}
