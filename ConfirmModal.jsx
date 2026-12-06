import { useEffect } from 'react';

export default function ConfirmModal({ show, title, message, confirmText = 'Delete', busy, onConfirm, onCancel }) {
  useEffect(() => {
    if (!show) return undefined;
    const onKey = (e) => e.key === 'Escape' && !busy && onCancel();
    document.addEventListener('keydown', onKey);
    return () => document.removeEventListener('keydown', onKey);
  }, [show, busy, onCancel]);

  if (!show) return null;
  return (
    <>
      <div className="modal d-block" tabIndex="-1" role="dialog" aria-modal="true" aria-labelledby="confirm-title">
        <div className="modal-dialog modal-dialog-centered">
          <div className="modal-content soft-card border-0">
            <div className="modal-body p-4">
              <h2 id="confirm-title" className="h5 mb-2">{title}</h2>
              <p className="text-muted mb-4">{message}</p>
              <div className="d-flex justify-content-end gap-2">
                <button className="btn btn-light" onClick={onCancel} disabled={busy}>Cancel</button>
                <button className="btn btn-danger" onClick={onConfirm} disabled={busy}>
                  {busy ? 'Deleting…' : confirmText}
                </button>
              </div>
            </div>
          </div>
        </div>
      </div>
      <div className="modal-backdrop show" onClick={busy ? undefined : onCancel} />
    </>
  );
}
