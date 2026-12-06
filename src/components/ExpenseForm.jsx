import { useEffect, useId, useState } from 'react';
import { CATEGORIES, MAX_COMMENT_LENGTH } from '../constants';
import { kopeksToRublesInput } from '../utils/money';
import { toIsoDate } from '../utils/format';
import { validateExpenseForm } from '../utils/validation';

const EMPTY = {
  amount: '',
  category: 'Продукты',
  spentAt: toIsoDate(new Date()),
  comment: '',
};

/** Управляемая форма: value / onSubmit / onCancel приходят из App через props. */
export function ExpenseForm({ value, onSubmit, onCancel }) {
  const formId = useId();
  const [fields, setFields] = useState(EMPTY);
  const [errors, setErrors] = useState({});

  // Редактирование — подставляем текущие значения; создание — пустая форма.
  useEffect(() => {
    if (value) {
      setFields({
        amount: kopeksToRublesInput(value.amountKopeks),
        category: value.category,
        spentAt: value.spentAt,
        comment: value.comment || '',
      });
    } else {
      setFields({ ...EMPTY, spentAt: toIsoDate(new Date()) });
    }
    setErrors({});
  }, [value]);

  function updateField(name, nextValue) {
    setFields((prev) => ({ ...prev, [name]: nextValue }));
    setErrors((prev) => {
      if (!prev[name]) return prev;
      const copy = { ...prev };
      delete copy[name];
      return copy;
    });
  }

  function handleSubmit(event) {
    event.preventDefault(); // без перезагрузки страницы
    const result = validateExpenseForm(fields);
    if (!result.ok) {
      setErrors(result.errors); // ошибка у поля, запись не создаём
      return;
    }
    onSubmit(result.values); // отдаём валидные данные родителю
  }

  const isEdit = Boolean(value);

  return (
    <div className="modal-backdrop" role="presentation" onClick={onCancel}>
      <div
        className="modal expense-form-modal"
        role="dialog"
        aria-modal="true"
        aria-labelledby={`${formId}-title`}
        onClick={(event) => event.stopPropagation()}
      >
        <p className="modal__eyebrow">Форма {isEdit ? 'редактирования' : 'создания'}</p>
        <h2 id={`${formId}-title`}>{isEdit ? 'Изменить расход' : 'Новый расход'}</h2>

        <form className="expense-form" onSubmit={handleSubmit} noValidate>
          <div className={`field ${errors.amount ? 'field--error' : ''}`}>
            <label htmlFor={`${formId}-amount`}>Сумма *</label>
            <input
              id={`${formId}-amount`}
              name="amount"
              inputMode="decimal"
              autoComplete="off"
              placeholder="0,00"
              value={fields.amount}
              onChange={(event) => updateField('amount', event.target.value)}
              aria-invalid={Boolean(errors.amount)}
              aria-describedby={errors.amount ? `${formId}-amount-error` : undefined}
            />
            {errors.amount ? (
              <span id={`${formId}-amount-error`} className="field__error">
                {errors.amount}
              </span>
            ) : null}
          </div>

          <div className={`field ${errors.category ? 'field--error' : ''}`}>
            <label htmlFor={`${formId}-category`}>Категория *</label>
            <select
              id={`${formId}-category`}
              name="category"
              value={fields.category}
              onChange={(event) => updateField('category', event.target.value)}
              aria-invalid={Boolean(errors.category)}
            >
              {CATEGORIES.map((category) => (
                <option key={category} value={category}>
                  {category}
                </option>
              ))}
            </select>
            {errors.category ? <span className="field__error">{errors.category}</span> : null}
          </div>

          <div className={`field ${errors.spentAt ? 'field--error' : ''}`}>
            <label htmlFor={`${formId}-date`}>Дата *</label>
            <input
              id={`${formId}-date`}
              name="spentAt"
              type="date"
              value={fields.spentAt}
              onChange={(event) => updateField('spentAt', event.target.value)}
              aria-invalid={Boolean(errors.spentAt)}
            />
            {errors.spentAt ? <span className="field__error">{errors.spentAt}</span> : null}
          </div>

          <div className={`field ${errors.comment ? 'field--error' : ''}`}>
            <label htmlFor={`${formId}-comment`}>
              Комментарий
              <span className="field__hint">
                {fields.comment.trim().length}/{MAX_COMMENT_LENGTH}
              </span>
            </label>
            <textarea
              id={`${formId}-comment`}
              name="comment"
              rows={3}
              maxLength={MAX_COMMENT_LENGTH}
              placeholder="Например: обед после учёбы"
              value={fields.comment}
              onChange={(event) => updateField('comment', event.target.value)}
            />
            {errors.comment ? <span className="field__error">{errors.comment}</span> : null}
          </div>

          <div className="modal__actions">
            <button type="button" className="btn btn--ghost" onClick={onCancel}>
              Отмена
            </button>
            <button type="submit" className="btn btn--primary">
              Сохранить
            </button>
          </div>
        </form>
      </div>
    </div>
  );
}
