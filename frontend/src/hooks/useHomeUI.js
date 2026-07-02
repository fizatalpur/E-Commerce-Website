import { useCallback, useEffect, useState } from 'react';

export function useHomeUI() {
  const [modalClosed, setModalClosed] = useState(false);
  const [overlayActive, setOverlayActive] = useState(false);
  const [activeMobileMenu, setActiveMobileMenu] = useState(null);
  const [openAccordions, setOpenAccordions] = useState({});

  const closeModal = useCallback(() => setModalClosed(true), []);
  const closeMobileMenus = useCallback(() => {
    setActiveMobileMenu(null);
    setOverlayActive(false);
  }, []);

  const openMobileMenu = useCallback((index) => {
    setActiveMobileMenu(index);
    setOverlayActive(true);
  }, []);

  const toggleAccordion = useCallback((id) => {
    setOpenAccordions((prev) => {
      const isOpen = !!prev[id];
      if (isOpen) {
        const next = { ...prev };
        delete next[id];
        return next;
      }
      return { [id]: true };
    });
  }, []);

  useEffect(() => {
    const onKeyDown = (e) => {
      if (e.key === 'Escape') closeMobileMenus();
    };
    window.addEventListener('keydown', onKeyDown);
    return () => window.removeEventListener('keydown', onKeyDown);
  }, [closeMobileMenus]);

  return {
    modalClosed,
    overlayActive,
    activeMobileMenu,
    openAccordions,
    closeModal,
    closeMobileMenus,
    openMobileMenu,
    toggleAccordion,
  };
}
