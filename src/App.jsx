import { useEffect, useMemo, useState } from 'react';
import { Sidebar } from './components/Sidebar';
import { ExpenseSummary } from './components/ExpenseSummary';
import { ExpenseFilters } from './components/ExpenseFilters';
import { ExpenseList } from './components/ExpenseList';
import { ExpenseForm } from './components/ExpenseForm';
import { ConfirmDialog } from './components/ConfirmDialog';
import { Toast } from './components/Toast';
import { EmptyState } from './components/EmptyState';
import { useExpenses } from './hooks/useExpenses';
import { currentMonthKey, formatMonthLabel, monthKeyFromIso } from './utils/format';
import './App.css';

const DEFAULT_FILTERS = {
  query: '',
  month: currentMonthKey(),
  category: '',
};

/** Корневой компонент: UI-состояние + связь дочерних компонентов через props/callbacks. */
export default function App() {
  const {
    items,
    ready,
    storageError,
    availableMonths,
    addExpense,
    updateExpense,
    deleteExpense,
    resetCorruptStorage,
  } = useExpenses();

  // UI-состояние (сами расходы живут в useExpenses).
  const [view, setView] = useState('overview');
  const [filters, setFilters] = useState(DEFAULT_FILTERS);
  const [formOpen, setFormOpen] = useState(false);
  const [editing, setEditing] = useState(null); // null = создание, объект = редактирование
  const [pendingDelete, setPendingDelete] = useState(null);
  const [toast, setToast] = useState(null);
  const [mobileNavOpen, setMobileNavOpen] = useState(false);

  useEffect(() => {
    if (!toast) return undefined;
    const timer = setTimeout(() => setToast(null), 3200);
    return () => clearTimeout(timer);
  }, [toast]);

  const monthsForSelect = useMemo(() => {
    const set = new Set(availableMonths);
    if (filters.month) set.add(filters.month);
    set.add(currentMonthKey());
    return [...set].sort((a, b) => (a < b ? 1 : -1));
  }, [availableMonths, filters.month]);

  // Месяц + категория + поиск применяются вместе (без учёта регистра).
  const filteredItems = useMemo(() => {
    const q = filters.query.trim().toLowerCase();
    return items.filter((item) => {
      const byMonth = !filters.month || monthKeyFromIso(item.spentAt) === filters.month;
      const byCategory = !filters.category || item.category === filters.category;
      const byQuery = !q || (item.comment || '').toLowerCase().includes(q);
      return byMonth && byCategory && byQuery;
    });
  }, [items, filters]);

  const recentItems = useMemo(() => filteredItems.slice(0, 5), [filteredItems]);

  function showToast(type, title, message) {
    setToast({ type, title, message });
  }

  function openCreate() {
    setEditing(null);
    setFormOpen(true);
  }

  function openEdit(item) {
    setEditing(item);
    setFormOpen(true);
  }

  // Callback из формы: создать или обновить запись.
  function handleSubmit(values) {
    const ok = editing ? updateExpense(editing.id, values) : addExpense(values);
    if (!ok) {
      showToast('error', 'Не удалось сохранить', 'Проверьте доступность хранилища');
      return;
    }
    setFormOpen(false);
    setEditing(null);
    showToast('success', 'Расход сохранён', 'Изменения отображены в списке');
  }

  // Удаление только после подтверждения в диалоге.
  function confirmDelete() {
    if (!pendingDelete) return;
    const ok = deleteExpense(pendingDelete.id);
    setPendingDelete(null);
    if (!ok) {
      showToast('error', 'Не удалось удалить', 'Проверьте доступность хранилища');
      return;
    }
    showToast('success', 'Расход удалён', 'Статистика пересчитана');
  }

  function resetFilters() {
    setFilters({ query: '', month: '', category: '' });
  }

  function handleViewChange(next) {
    setView(next);
    setMobileNavOpen(false);
  }

  if (!ready) {
    return (
      <div className="app-shell">
        <div className="skeleton-page" aria-busy="true" aria-label="Загрузка">
          <div className="skeleton-block skeleton-block--side" />
          <div className="skeleton-main">
            <div className="skeleton-block skeleton-block--wide" />
            <div className="skeleton-row">
              <div className="skeleton-block" />
              <div className="skeleton-block" />
              <div className="skeleton-block" />
            </div>
            <div className="skeleton-block skeleton-block--list" />
          </div>
        </div>
      </div>
    );
  }

  if (storageError === 'corrupt') {
    return (
      <div className="app-shell centered">
        <EmptyState
          title="Данные повреждены"
          description="В localStorage найден некорректный JSON. Можно сбросить хранилище и начать заново."
          actionLabel="Сбросить данные"
          onAction={() => {
            if (resetCorruptStorage()) {
              showToast('success', 'Хранилище очищено', 'Можно добавлять новые расходы');
            } else {
              showToast('error', 'Не удалось сбросить', 'Проверьте доступность хранилища');
            }
          }}
        />
        <Toast toast={toast} onClose={() => setToast(null)} />
      </div>
    );
  }

  const hasAnyItems = items.length > 0;
  const statsMonth = filters.month || currentMonthKey();

  return (
    <div className="app-shell">
      <button
        type="button"
        className="mobile-menu-btn"
        onClick={() => setMobileNavOpen((open) => !open)}
        aria-expanded={mobileNavOpen}
        aria-controls="app-sidebar"
      >
        Меню
      </button>

      <div id="app-sidebar" className={`sidebar-wrap ${mobileNavOpen ? 'is-open' : ''}`}>
        <Sidebar activeView={view} onChangeView={handleViewChange} />
      </div>

      <main className="workspace">
        <header className="workspace__header">
          <div>
            <p className="eyebrow">Рабочее пространство</p>
            <h2>
              {view === 'overview' && 'Обзор расходов'}
              {view === 'operations' && 'Операции'}
              {view === 'analytics' && 'Аналитика'}
            </h2>
            <p className="workspace__subtitle">
              {view === 'operations'
                ? `Найдено ${filteredItems.length} ${pluralOps(filteredItems.length)}`
                : formatMonthLabel(statsMonth)}
            </p>
          </div>
          <button type="button" className="btn btn--primary" onClick={openCreate}>
            + Добавить расход
          </button>
        </header>

        {storageError === 'unavailable' || storageError === 'quota' ? (
          <div className="banner banner--error" role="alert">
            {storageError === 'quota'
              ? 'Хранилище переполнено. Удалите часть записей или очистите данные браузера.'
              : 'localStorage недоступен. Изменения не будут сохранены между перезагрузками.'}
          </div>
        ) : null}

        {(view === 'overview' || view === 'analytics') && (
          <ExpenseSummary items={items} month={statsMonth} />
        )}

        {(view === 'operations' || view === 'overview') && (
          <>
            <ExpenseFilters
              month={filters.month}
              category={filters.category}
              query={filters.query}
              months={monthsForSelect}
              onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
              onReset={resetFilters}
            />

            <section className="panel">
              <div className="panel-head">
                <h2>{view === 'overview' ? 'Последние операции' : 'Список операций'}</h2>
                {view === 'overview' ? (
                  <button type="button" className="btn btn--text" onClick={() => setView('operations')}>
                    Все операции →
                  </button>
                ) : null}
              </div>

              {!hasAnyItems ? (
                <EmptyState
                  title="Пока нет расходов"
                  description="Добавьте первую операцию, чтобы увидеть расходы и статистику"
                  actionLabel="+ Добавить расход"
                  onAction={openCreate}
                />
              ) : filteredItems.length === 0 ? (
                <EmptyState
                  title="Ничего не найдено"
                  description="Попробуйте изменить поиск или сбросить фильтры"
                  actionLabel="Сбросить фильтры"
                  onAction={resetFilters}
                />
              ) : (
                <ExpenseList
                  items={view === 'overview' ? recentItems : filteredItems}
                  onEdit={openEdit}
                  onDelete={setPendingDelete}
                />
              )}
            </section>
          </>
        )}

        {view === 'analytics' && (
          <section className="panel">
            <div className="panel-head">
              <h2>Как читать статистику</h2>
            </div>
            <p className="muted analytics-note">
              Итог и распределение по категориям считаются за выбранный месяц. Фильтр категории влияет
              только на список операций, но не на месячную статистику.
            </p>
            <ExpenseFilters
              month={filters.month}
              category={filters.category}
              query={filters.query}
              months={monthsForSelect}
              onChange={(patch) => setFilters((prev) => ({ ...prev, ...patch }))}
              onReset={resetFilters}
            />
          </section>
        )}
      </main>

      <nav className="mobile-tabs" aria-label="Мобильная навигация">
        <button
          type="button"
          className={view === 'overview' ? 'is-active' : ''}
          onClick={() => setView('overview')}
        >
          Главная
        </button>
        <button
          type="button"
          className={view === 'operations' ? 'is-active' : ''}
          onClick={() => setView('operations')}
        >
          Поиск
        </button>
        <button
          type="button"
          className={view === 'analytics' ? 'is-active' : ''}
          onClick={() => setView('analytics')}
        >
          Аналитика
        </button>
      </nav>

      {formOpen ? (
        <ExpenseForm value={editing} onSubmit={handleSubmit} onCancel={() => setFormOpen(false)} />
      ) : null}

      <ConfirmDialog
        open={Boolean(pendingDelete)}
        title="Удалить расход?"
        message={
          pendingDelete
            ? `${pendingDelete.comment?.trim() || pendingDelete.category} будет удалён без восстановления`
            : ''
        }
        onCancel={() => setPendingDelete(null)}
        onConfirm={confirmDelete}
      />

      <Toast toast={toast} onClose={() => setToast(null)} />
    </div>
  );
}

function pluralOps(count) {
  const mod10 = count % 10;
  const mod100 = count % 100;
  if (mod10 === 1 && mod100 !== 11) return 'операция';
  if (mod10 >= 2 && mod10 <= 4 && (mod100 < 12 || mod100 > 14)) return 'операции';
  return 'операций';
}
