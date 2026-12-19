import { createContext, useContext, useState, useEffect } from 'react';

const ShopContext = createContext(null);

export function ShopProvider({ children }) {
  const [cart, setCart] = useState([]);
  const [wishlist, setWishlist] = useState([]);

  useEffect(() => {
    fetch('/api/cart')
      .then((res) => (res.ok ? res.json() : []))
      .then(setCart)
      .catch(() => {});

    fetch('/api/wishlist')
      .then((res) => (res.ok ? res.json() : []))
      .then(setWishlist)
      .catch(() => {});
  }, []);

  const addToCart = async (product, size) => {
    const selectedSize = size || product.sizes?.[0] || 'Standard';
    try {
      const res = await fetch('/api/cart', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product, selectedSize }),
      });
      if (res.ok) {
        setCart(await res.json());
      }
    } catch {
      // Fallback if server is offline
    }
  };

  const removeFromCart = async (id, selectedSize) => {
    try {
      const res = await fetch(
        `/api/cart/${id}?selectedSize=${encodeURIComponent(selectedSize)}`,
        { method: 'DELETE' }
      );
      if (res.ok) {
        setCart(await res.json());
      }
    } catch {
      // Fallback if server is offline
    }
  };

  const updateQuantity = async (id, selectedSize, delta) => {
    try {
      const res = await fetch(`/api/cart/${id}`, {
        method: 'PATCH',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ selectedSize, delta }),
      });
      if (res.ok) {
        setCart(await res.json());
      }
    } catch {
      // Fallback if server is offline
    }
  };

  const clearCart = async () => {
    try {
      const res = await fetch('/api/cart', { method: 'DELETE' });
      if (res.ok) {
        setCart(await res.json());
      }
    } catch {
      // Fallback if server is offline
    }
  };

  const toggleWishlist = async (product) => {
    try {
      const res = await fetch('/api/wishlist/toggle', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ product }),
      });
      if (res.ok) {
        setWishlist(await res.json());
      }
    } catch {
      // Fallback if server is offline
    }
  };

  const isInWishlist = (id) => wishlist.some((item) => item.id === id);

  const cartCount = cart.reduce((sum, item) => sum + item.quantity, 0);
  const cartTotal = cart.reduce((sum, item) => sum + item.price * item.quantity, 0);

  return (
    <ShopContext.Provider
      value={{
        cart,
        wishlist,
        cartCount,
        cartTotal,
        addToCart,
        removeFromCart,
        updateQuantity,
        clearCart,
        toggleWishlist,
        isInWishlist,
      }}
    >
      {children}
    </ShopContext.Provider>
  );
}

export function useShop() {
  const ctx = useContext(ShopContext);
  if (!ctx) throw new Error('useShop must be used within ShopProvider');
  return ctx;
}
