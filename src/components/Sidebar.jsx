export function Sidebar({ activeView, onChangeView }) {
  const links = [
    { id: 'overview', label: 'Обзор' },
    { id: 'operations', label: 'Все операции' },
    { id: 'analytics', label: 'Аналитика' },
  ];

  return (
    <aside className="sidebar">
      <div className="sidebar__brand">
        <h1>Траты</h1>
        <p>личный бюджет</p>
      </div>

      <nav className="sidebar__nav" aria-label="Основная навигация">
        {links.map((link) => (
          <button
            key={link.id}
            type="button"
            className={`sidebar__link ${activeView === link.id ? 'is-active' : ''}`}
            onClick={() => onChangeView(link.id)}
          >
            {link.label}
          </button>
        ))}
      </nav>

      <p className="sidebar__footer">Траты • React</p>
    </aside>
  );
}
