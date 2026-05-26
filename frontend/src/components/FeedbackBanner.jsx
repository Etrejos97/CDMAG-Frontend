import './FeedbackBanner.css';

/**
 * Mensaje visible de éxito/error sin depender de alert() nativo.
 */
export default function FeedbackBanner({ type = 'success', message, onClose }) {
  if (!message) return null;

  return (
    <div className={`cdmag-feedback cdmag-feedback-${type}`} role="status" aria-live="polite">
      <span className="cdmag-feedback-icon">{type === 'success' ? '✅' : '⚠️'}</span>
      <p>{message}</p>
      {onClose && (
        <button type="button" className="cdmag-feedback-close" onClick={onClose} aria-label="Cerrar">
          ✕
        </button>
      )}
    </div>
  );
}
