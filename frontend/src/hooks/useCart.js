import { useCallback, useEffect, useState } from 'react';

export function useCart() {
  const [cartCount, setCartCount] = useState(0);

  const refreshCartCount = useCallback(() => {
    const cart = JSON.parse(localStorage.getItem('cart') || '[]');
    setCartCount(cart.length);
  }, []);

  useEffect(() => {
    refreshCartCount();
  }, [refreshCartCount]);

  const goToCart = useCallback(() => {
    window.location.href = '/cart';
  }, []);

  const goToLogin = useCallback(() => {
    window.location.href = '/login';
  }, []);

  return { cartCount, refreshCartCount, goToCart, goToLogin };
}
