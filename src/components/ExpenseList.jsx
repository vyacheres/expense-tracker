import { ExpenseItem } from './ExpenseItem';
import { EmptyState } from './EmptyState';

export function ExpenseList({ items, onEdit, onDelete, emptyTitle, emptyDescription, onEmptyAction, emptyActionLabel }) {
  if (!items.length) {
    return (
      <EmptyState
        title={emptyTitle}
        description={emptyDescription}
        actionLabel={emptyActionLabel}
        onAction={onEmptyAction}
      />
    );
  }

  return (
    <div className="expense-list" role="list">
      {items.map((item) => (
        <div key={item.id} role="listitem">
          <ExpenseItem item={item} onEdit={onEdit} onDelete={onDelete} />
        </div>
      ))}
    </div>
  );
}
