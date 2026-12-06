import { useCallback, useEffect, useMemo, useState } from 'react';
import { clearStorage, loadExpenses, saveExpenses } from '../utils/storage';
import { monthKeyFromIso } from '../utils/format';

function createId() {
  if (typeof crypto !== 'undefined' && crypto.randomUUID) {
    return crypto.randomUUID();
  }
  return `exp_${Date.now()}_${Math.random().toString(16).slice(2)}`;
}

/** Новые даты сверху; исходный массив не мутируем. */
function sortByDateDesc(items) {
  return [...items].sort((a, b) => {
    if (a.spentAt === b.spentAt) {
      return String(b.id).localeCompare(String(a.id));
    }
    return a.spentAt < b.spentAt ? 1 : -1;
  });
}

/** Хук: список расходов + CRUD + запись в localStorage. */
export function useExpenses() {
  const [items, setItems] = useState([]);
  const [ready, setReady] = useState(false);
  const [storageError, setStorageError] = useState(null);

  // Один раз при старте читаем данные из localStorage.
  useEffect(() => {
    const result = loadExpenses();
    if (!result.ok) {
      setStorageError(result.code);
      setItems([]);
    } else {
      setItems(sortByDateDesc(result.items));
    }
    setReady(true);
  }, []);

  // Сохраняем новый список в storage и в state. false = не удалось записать.
  const persist = useCallback((nextItems) => {
    const sorted = sortByDateDesc(nextItems);
    const result = saveExpenses(sorted);
    if (!result.ok) {
      setStorageError(result.code);
      return false;
    }
    setStorageError(null);
    setItems(sorted);
    return true;
  }, []);

  const addExpense = useCallback(
    (payload) => {
      // Иммутабельно: новый массив = новая запись + старые items.
      const next = [
        {
          id: createId(),
          amountKopeks: payload.amountKopeks,
          category: payload.category,
          spentAt: payload.spentAt,
          comment: payload.comment,
        },
        ...items,
      ];
      return persist(next);
    },
    [items, persist],
  );

  const updateExpense = useCallback(
    (id, payload) => {
      const next = items.map((item) =>
        item.id === id
          ? {
              ...item,
              amountKopeks: payload.amountKopeks,
              category: payload.category,
              spentAt: payload.spentAt,
              comment: payload.comment,
            }
          : item,
      );
      return persist(next);
    },
    [items, persist],
  );

  const deleteExpense = useCallback(
    (id) => {
      const next = items.filter((item) => item.id !== id);
      return persist(next);
    },
    [items, persist],
  );

  const resetCorruptStorage = useCallback(() => {
    const cleared = clearStorage();
    if (!cleared.ok) {
      setStorageError(cleared.code || 'unavailable');
      return false;
    }
    setStorageError(null);
    setItems([]);
    return true;
  }, []);

  const availableMonths = useMemo(() => {
    const keys = new Set(items.map((item) => monthKeyFromIso(item.spentAt)));
    return [...keys].sort((a, b) => (a < b ? 1 : -1));
  }, [items]);

  return {
    items,
    ready,
    storageError,
    availableMonths,
    addExpense,
    updateExpense,
    deleteExpense,
    resetCorruptStorage,
  };
}
