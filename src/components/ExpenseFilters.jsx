import { CATEGORIES } from '../constants';
import { formatMonthLabel } from '../utils/format';

export function ExpenseFilters({ month, category, query, months, onChange, onReset }) {
  return (
    <section className="filters" aria-label="Поиск и фильтры">
      <div className="filters__search">
        <label className="sr-only" htmlFor="expense-search">
          Поиск по комментарию
        </label>
        <input
          id="expense-search"
          type="search"
          placeholder="Поиск по комментарию"
          value={query}
          onChange={(event) => onChange({ query: event.target.value })}
        />
      </div>

      <div className="filters__controls">
        <label className="sr-only" htmlFor="expense-month">
          Месяц
        </label>
        <select
          id="expense-month"
          value={month}
          onChange={(event) => onChange({ month: event.target.value })}
        >
          <option value="">Все месяцы</option>
          {months.map((key) => (
            <option key={key} value={key}>
              {formatMonthLabel(key)}
            </option>
          ))}
        </select>

        <label className="sr-only" htmlFor="expense-category">
          Категория
        </label>
        <select
          id="expense-category"
          value={category}
          onChange={(event) => onChange({ category: event.target.value })}
        >
          <option value="">Все категории</option>
          {CATEGORIES.map((name) => (
            <option key={name} value={name}>
              {name}
            </option>
          ))}
        </select>

        <button type="button" className="btn btn--ghost" onClick={onReset}>
          Сбросить
        </button>
      </div>
    </section>
  );
}
