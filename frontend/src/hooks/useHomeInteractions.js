import { useEffect } from 'react';
import { useHomeUIContext } from '../context/HomeUIContext';

/**
 * Preserves original script.js mobile menu and accordion behavior using React-managed state.
 */
export function useHomeInteractions() {
  const {
    overlayActive,
    activeMobileMenu,
    openAccordions,
    closeMobileMenus,
    openMobileMenu,
    toggleAccordion,
  } = useHomeUIContext();

  useEffect(() => {
    const mobileMenus = document.querySelectorAll('[data-mobile-menu]');
    mobileMenus.forEach((menu, index) => {
      menu.classList.toggle('active', activeMobileMenu === index);
    });
  }, [activeMobileMenu]);

  useEffect(() => {
    const overlay = document.querySelector('[data-overlay]');
    if (overlay) {
      overlay.classList.toggle('active', overlayActive);
    }
  }, [overlayActive]);

  useEffect(() => {
    const accordionBtns = document.querySelectorAll('[data-accordion-btn]');
    accordionBtns.forEach((btn, index) => {
      const panel = btn.nextElementSibling;
      if (!panel) return;
      const id = String(index);
      const isOpen = !!openAccordions[id];
      btn.classList.toggle('active', isOpen);
      panel.classList.toggle('active', isOpen);
    });
  }, [openAccordions]);

  useEffect(() => {
    const openBtns = document.querySelectorAll('[data-mobile-menu-open-btn]');
    const closeBtns = document.querySelectorAll('[data-mobile-menu-close-btn]');
    const overlay = document.querySelector('[data-overlay]');

    const openHandlers = [];
    openBtns.forEach((btn, index) => {
      const handler = () => openMobileMenu(index);
      btn.addEventListener('click', handler);
      openHandlers.push({ btn, handler });
    });

    const closeHandler = () => closeMobileMenus();
    closeBtns.forEach((btn) => btn.addEventListener('click', closeHandler));
    overlay?.addEventListener('click', closeHandler);

    const accordionBtns = document.querySelectorAll('[data-accordion-btn]');
    const accordionHandlers = [];
    accordionBtns.forEach((btn, index) => {
      const handler = () => toggleAccordion(String(index));
      btn.addEventListener('click', handler);
      accordionHandlers.push({ btn, handler });
    });

    return () => {
      openHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
      closeBtns.forEach((btn) => btn.removeEventListener('click', closeHandler));
      overlay?.removeEventListener('click', closeHandler);
      accordionHandlers.forEach(({ btn, handler }) => btn.removeEventListener('click', handler));
    };
  }, [closeMobileMenus, openMobileMenu, toggleAccordion]);
}

export function useHeaderActions() {
  const { cartCount, goToCart, goToLogin } = useHomeUIContext();

  useEffect(() => {
    const userActions = document.querySelector('.header-user-actions');
    if (!userActions) return;

    const personBtn = userActions.querySelector('.action-btn:first-child');
    const bagBtn = userActions.querySelector('.action-btn:last-child');

    if (bagBtn) {
      const countSpan = bagBtn.querySelector('.count');
      if (countSpan) countSpan.textContent = String(cartCount);
      bagBtn.onclick = goToCart;
    }

    if (personBtn) {
      personBtn.onclick = goToLogin;
    }
  }, [cartCount, goToCart, goToLogin]);

  useEffect(() => {
    const bottomNav = document.querySelector('.mobile-bottom-navigation');
    if (!bottomNav) return;

    const bagBtn = bottomNav.querySelectorAll('.action-btn')[1];
    if (bagBtn) {
      const countSpan = bagBtn.querySelector('.count');
      if (countSpan) countSpan.textContent = String(cartCount);
      bagBtn.onclick = goToCart;
    }
  }, [cartCount, goToCart]);
}

export function useProductLinks() {
  const { goToLogin, refreshCartCount } = useHomeUIContext();

  useEffect(() => {
    const products = document.querySelectorAll('.product-grid .showcase');
    products.forEach((product, index) => {
      const id = index + 1;
      const titleLink = product.querySelector('.showcase-title');
      const imgLink = product.querySelector('.showcase-banner');
      const eyeBtn = product.querySelector('.btn-action [name="eye-outline"]')?.parentElement;
      const bagBtn = product.querySelector('.btn-action [name="bag-add-outline"]')?.parentElement;

      if (titleLink) titleLink.href = `/product/${id}`;
      if (imgLink) {
        imgLink.style.cursor = 'pointer';
        imgLink.onclick = () => {
          window.location.href = `/product/${id}`;
        };
      }
      if (eyeBtn) {
        eyeBtn.onclick = (e) => {
          e.stopPropagation();
          window.location.href = `/product/${id}`;
        };
      }
      if (bagBtn) {
        bagBtn.onclick = (e) => {
          e.stopPropagation();
          const cart = JSON.parse(localStorage.getItem('cart') || '[]');
          const existingItem = cart.find((item) => item.id === id);
          if (existingItem) {
            existingItem.quantity += 1;
          } else {
            cart.push({ id, quantity: 1 });
          }
          localStorage.setItem('cart', JSON.stringify(cart));
          refreshCartCount();
          alert('Product added to cart!');
        };
      }
    });
  }, [goToLogin, refreshCartCount]);
}
