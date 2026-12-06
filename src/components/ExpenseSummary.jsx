import { CATEGORIES, CATEGORY_COLORS } from '../constants';
import { formatMoney } from '../utils/money';
import { formatMonthLabel, monthKeyFromIso } from '../utils/format';

function pluralOps(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'операция';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'операции';
  return 'операций';
}

/** Итоги за месяц. Фильтр категории из списка сюда не передаётся. */
export function ExpenseSummary({ items, month }) {
  const monthItems = month
    ? items.filter((item) => monthKeyFromIso(item.spentAt) === month)
    : items;

  const total = monthItems.reduce((sum, item) => sum + item.amountKopeks, 0);
  const byCategory = CATEGORIES.map((name) => {
    const amount = monthItems
      .filter((item) => item.category === name)
      .reduce((sum, item) => sum + item.amountKopeks, 0);
    const count = monthItems.filter((item) => item.category === name).length;
    return { name, amount, count };
  }).filter((row) => row.amount > 0);

  const topCategory = [...byCategory].sort((a, b) => b.amount - a.amount)[0];
  const maxCategory = byCategory.reduce((max, row) => Math.max(max, row.amount), 0) || 1;

  return (
    <section className="summary" aria-label="Статистика месяца">
      <div className="summary__cards">
        <article className="stat-card">
          <p className="stat-card__label">Расходы за месяц</p>
          <p className="stat-card__value">{formatMoney(total)}</p>
          <p className="stat-card__meta">{formatMonthLabel(month) || 'Все периоды'}</p>
        </article>

        <article className="stat-card">
          <p className="stat-card__label">Операций</p>
          <p className="stat-card__value">{monthItems.length}</p>
          <p className="stat-card__meta">За выбранный период</p>
        </article>

        <article className="stat-card">
          <p className="stat-card__label">Топ-категория</p>
          <p className="stat-card__value">{topCategory ? topCategory.name : '—'}</p>
          <p className="stat-card__meta">
            {topCategory ? `${topCategory.count} ${pluralOps(topCategory.count)}` : 'Пока нет данных'}
          </p>
        </article>
      </div>

      <article className="category-panel">
        <div className="panel-head">
          <h2>По категориям</h2>
          <span>Только выбранный месяц</span>
        </div>

        {byCategory.length === 0 ? (
          <p className="muted">Нет расходов за этот месяц</p>
        ) : (
          <ul className="category-bars">
            {byCategory
              .sort((a, b) => b.amount - a.amount)
              .map((row) => (
                <li key={row.name}>
                  <div className="category-bars__row">
                    <span>{row.name}</span>
                    <strong>{formatMoney(row.amount)}</strong>
                  </div>
                  <div className="category-bars__track" aria-hidden="true">
                    <div
                      className="category-bars__fill"
                      style={{
                        width: `${Math.max(8, (row.amount / maxCategory) * 100)}%`,
                        backgroundColor: CATEGORY_COLORS[row.name],
                      }}
                    />
                  </div>
                </li>
              ))}
          </ul>
        )}
      </article>
    </section>
  );
}
