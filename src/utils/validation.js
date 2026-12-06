import { MAX_AMOUNT_RUB, MAX_COMMENT_LENGTH, CATEGORIES } from '../constants';
import { rublesToKopeks } from './money';
import { isValidIsoDate } from './format';

/** Проверка полей формы. При ошибке запись не сохраняется. */
export function validateExpenseForm({ amount, category, spentAt, comment }) {
  const errors = {};

  const trimmedAmount = String(amount ?? '').trim();
  if (!trimmedAmount) {
    errors.amount = 'Укажите сумму';
  } else {
    const normalized = trimmedAmount.replace(/\s/g, '').replace(',', '.');
    if (!/^\d+([.,]\d+)?$/.test(trimmedAmount.replace(/\s/g, ''))) {
      errors.amount = 'Сумма должна быть числом';
    } else if (/\.\d{3,}|,(\d{3,})/.test(trimmedAmount.replace(/\s/g, ''))) {
      errors.amount = 'Не больше двух знаков после запятой';
    } else {
      // В данных храним копейки; 0 и отрицательные суммы запрещены.
      const kopeks = rublesToKopeks(trimmedAmount);
      if (kopeks === null) {
        errors.amount = 'Некорректная сумма';
      } else if (kopeks <= 0) {
        errors.amount = 'Укажите сумму больше 0';
      } else if (kopeks > MAX_AMOUNT_RUB * 100) {
        errors.amount = `Сумма не больше ${MAX_AMOUNT_RUB.toLocaleString('ru-RU')} ₽`;
      } else if (!/^\d+(\.\d{1,2})?$/.test(normalized)) {
        errors.amount = 'Не больше двух знаков после запятой';
      }
    }
  }

  if (!category) {
    errors.category = 'Выберите категорию';
  } else if (!CATEGORIES.includes(category)) {
    errors.category = 'Неизвестная категория';
  }

  if (!spentAt) {
    errors.spentAt = 'Укажите дату';
  } else if (!isValidIsoDate(spentAt)) {
    errors.spentAt = 'Укажите реальную календарную дату';
  }

  const trimmedComment = String(comment ?? '').trim();
  if (trimmedComment.length > MAX_COMMENT_LENGTH) {
    errors.comment = `Не больше ${MAX_COMMENT_LENGTH} символов`;
  }

  return {
    ok: Object.keys(errors).length === 0,
    errors,
    values: {
      amountKopeks: rublesToKopeks(trimmedAmount),
      category,
      spentAt,
      comment: trimmedComment,
    },
  };
}
