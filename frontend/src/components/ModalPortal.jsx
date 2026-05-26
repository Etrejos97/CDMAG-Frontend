import { useEffect } from 'react';
import { createPortal } from 'react-dom';

/**
 * Renderiza modales en document.body para evitar que backdrop-filter
 * del contenedor padre desplace el centrado en viewport.
 */
export default function ModalPortal({ children, lockScroll = true }) {
  useEffect(() => {
    if (!lockScroll) return undefined;
    const prev = document.body.style.overflow;
    document.body.style.overflow = 'hidden';
    return () => {
      document.body.style.overflow = prev;
    };
  }, [lockScroll]);

  return createPortal(children, document.body);
}
