import ModalPortal from './ModalPortal.jsx';
import './ConfirmDialog.css';

/**
 * Diálogo de confirmación reutilizable (reemplaza window.confirm nativo).
 */
export default function ConfirmDialog({
  open,
  title = 'Confirmar acción',
  message,
  confirmLabel = 'Confirmar',
  cancelLabel = 'Cancelar',
  variant = 'danger',
  onConfirm,
  onCancel,
}) {
  if (!open) return null;

  return (
    <ModalPortal>
      <div
        className="cdmag-dialog-overlay"
        role="presentation"
        onClick={onCancel}
      >
        <div
          className="cdmag-dialog"
          role="alertdialog"
          aria-modal="true"
          aria-labelledby="cdmag-dialog-title"
          onClick={(e) => e.stopPropagation()}
        >
          <h3 id="cdmag-dialog-title">{title}</h3>
          <p>{message}</p>
          <div className="cdmag-dialog-actions">
            <button type="button" className="cdmag-dialog-btn-cancel" onClick={onCancel}>
              {cancelLabel}
            </button>
            <button
              type="button"
              className={`cdmag-dialog-btn-confirm cdmag-dialog-btn-${variant}`}
              onClick={onConfirm}
            >
              {confirmLabel}
            </button>
          </div>
        </div>
      </div>
    </ModalPortal>
  );
}
