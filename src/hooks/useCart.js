import { useState, useEffect, useCallback, useMemo } from "react";

const CART_KEY = "fungi-concaran:consulta";

function readStoredCart() {
  try {
    const raw = localStorage.getItem(CART_KEY);
    if (!raw) return [];
    const parsed = JSON.parse(raw);
    if (!Array.isArray(parsed)) return [];
    return parsed.map((item) => ({
      ...item,
      img:
        typeof item.img === "string" && item.img.startsWith("images/")
          ? `/${item.img}`
          : item.img,
    }));
  } catch {
    return [];
  }
}

export function useCart() {
  const [items, setItems] = useState(readStoredCart);
  const [bumpKey, setBumpKey] = useState(0);

  useEffect(() => {
    try {
      localStorage.setItem(CART_KEY, JSON.stringify(items));
    } catch {
      /* modo privado / cuota */
    }
  }, [items]);

  const totalCount = useMemo(
    () => items.reduce((sum, item) => sum + item.qty, 0),
    [items]
  );

  const itemIds = useMemo(() => new Set(items.map((item) => item.id)), [items]);

  const addItem = useCallback((product) => {
    setItems((prev) => {
      if (prev.some((i) => i.id === product.id)) return prev;
      return [...prev, { id: product.id, name: product.name, img: product.img, qty: 1 }];
    });
    setBumpKey((k) => k + 1);
  }, []);

  const updateQty = useCallback((id, delta) => {
    setItems((prev) =>
      prev.map((item) =>
        item.id === id
          ? { ...item, qty: Math.min(20, Math.max(1, item.qty + delta)) }
          : item
      )
    );
  }, []);

  const removeItem = useCallback((id) => {
    setItems((prev) => prev.filter((item) => item.id !== id));
  }, []);

  const clearCart = useCallback(() => {
    setItems([]);
  }, []);

  const formatCartText = useCallback(
    () => items.map((i) => `• ${i.qty} x ${i.name}`).join("\n"),
    [items]
  );

  return {
    items,
    totalCount,
    itemIds,
    bumpKey,
    addItem,
    updateQty,
    removeItem,
    clearCart,
    formatCartText,
  };
}
