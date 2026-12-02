import { CATEGORY_COLORS } from '../constants';
import { formatDateLabel, letterFromComment } from '../utils/format';
import { formatMoneySigned } from '../utils/money';

export function ExpenseItem({ item, onEdit, onDelete }) {
  const title = item.comment?.trim() || item.category;
  const letter = letterFromComment(item.comment, item.category);
  const color = CATEGORY_COLORS[item.category] || CATEGORY_COLORS['Другое'];

  return (
    <article className="expense-item">
      <div className="expense-item__badge" style={{ backgroundColor: `${color}22`, color }} aria-hidden="true">
        {letter}
      </div>
      <div className="expense-item__main">
        <h3>{title}</h3>
        <p>
          {item.category} · {formatDateLabel(item.spentAt)}
        </p>
      </div>
      <div className="expense-item__meta">
        <strong>{formatMoneySigned(item.amountKopeks)}</strong>
        <div className="expense-item__actions">
          <button type="button" className="btn btn--text" onClick={() => onEdit(item)}>
            Изменить
          </button>
          <button type="button" className="btn btn--text btn--text-danger" onClick={() => onDelete(item)}>
            Удалить
          </button>
        </div>
      </div>
    </article>
  );
}
