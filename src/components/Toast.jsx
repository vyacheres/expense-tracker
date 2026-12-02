export function Toast({ toast, onClose }) {
  if (!toast) return null;

  return (
    <div className={`toast toast--${toast.type}`} role="status" aria-live="polite">
      <div className="toast__body">
        <strong>{toast.title}</strong>
        {toast.message ? <p>{toast.message}</p> : null}
      </div>
      <button type="button" className="toast__close" onClick={onClose} aria-label="Закрыть уведомление">
        ×
      </button>
    </div>
  );
}
