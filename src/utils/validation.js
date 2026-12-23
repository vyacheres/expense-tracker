import { MAX_AMOUNT_RUB, MAX_COMMENT_LENGTH, CATEGORIES } from '../constants';
import { parseRublesInput } from './money';
import { isValidIsoDate } from './format';

/** Проверка полей формы. При ошибке запись не сохраняется. */
export function validateExpenseForm({ amount, category, spentAt, comment }) {
  const errors = {};
  const { kopeks, error } = parseRublesInput(amount);

  if (error === 'empty') {
    errors.amount = 'Укажите сумму';
  } else if (error === 'number') {
    errors.amount = 'Сумма должна быть числом';
  } else if (error === 'precision') {
    errors.amount = 'Не больше двух знаков после запятой';
  } else if (kopeks <= 0) {
    errors.amount = 'Укажите сумму больше 0';
  } else if (kopeks > MAX_AMOUNT_RUB * 100) {
    errors.amount = `Сумма не больше ${MAX_AMOUNT_RUB.toLocaleString('ru-RU')} ₽`;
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
      amountKopeks: kopeks,
      category,
      spentAt,
      comment: trimmedComment,
    },
  };
}
