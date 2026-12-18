import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { addItem, sanitizeCart, setQuantity, summarizeCart, type AddInput, type CartSummary } from "../lib/cart";
import type { CartItem } from "../types";

const STORAGE_KEY = "phytoshop2.cart.v1";

interface CartContextValue {
  items: CartItem[];
  summary: CartSummary;
  add: (input: AddInput) => void;
  setQty: (key: string, quantity: number) => void;
  remove: (key: string) => void;
  clear: () => void;
  isOpen: boolean;
  openCart: () => void;
  closeCart: () => void;
}

const CartContext = createContext<CartContextValue | null>(null);

function readStored(): CartItem[] {
  try {
    return sanitizeCart(JSON.parse(localStorage.getItem(STORAGE_KEY) ?? "null"));
  } catch {
    return [];
  }
}

export function CartProvider({ children }: { children: ReactNode }) {
  const [items, setItems] = useState<CartItem[]>(() => readStored());
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  const summary = useMemo(() => summarizeCart(items), [items]);

  const add = useCallback((input: AddInput) => {
    setItems((current) => addItem(current, input));
    setOpen(true);
  }, []);

  const setQty = useCallback((key: string, quantity: number) => {
    setItems((current) => setQuantity(current, key, quantity));
  }, []);

  const remove = useCallback((key: string) => {
    setItems((current) => setQuantity(current, key, 0));
  }, []);

  const clear = useCallback(() => setItems([]), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      summary,
      add,
      setQty,
      remove,
      clear,
      isOpen,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
    }),
    [items, summary, add, setQty, remove, clear, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart doit être utilisé dans CartProvider");
  return context;
}
