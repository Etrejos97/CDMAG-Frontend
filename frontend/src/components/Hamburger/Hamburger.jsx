import './Hamburger.css';

/**
 * Botón menú móvil (44×44px). Solo visible en viewport < 768px vía CSS.
 */
export default function Hamburger({ open, onToggle }) {
  return (
    <button
      type="button"
      className={`hamburger-btn ${open ? 'hamburger-btn--open' : ''}`}
      onClick={onToggle}
      aria-label={open ? 'Cerrar menú de navegación' : 'Abrir menú de navegación'}
      aria-expanded={open}
    >
      <span />
      <span />
      <span />
    </button>
  );
}
