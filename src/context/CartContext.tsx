import { createContext, useCallback, useContext, useEffect, useMemo, useState, type ReactNode } from "react";
import { addItem, sanitizeCart, setQuantity, summarizeCart, type AddInput, type CartSummary } from "../lib/cart";
import { loadMember, saveMember } from "../lib/trackingStore";
import type { CartItem } from "../types";

const STORAGE_KEY = "phytoshop2.cart.v1";

interface CartContextValue {
  items: CartItem[];
  summary: CartSummary;
  member: boolean;
  activateMember: () => void;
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
  const [member, setMember] = useState(() => loadMember());
  const [isOpen, setOpen] = useState(false);

  useEffect(() => {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(items));
  }, [items]);

  useEffect(() => {
    saveMember(member);
  }, [member]);

  const summary = useMemo(() => summarizeCart(items, { member }), [items, member]);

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
  const activateMember = useCallback(() => setMember(true), []);

  const value = useMemo<CartContextValue>(
    () => ({
      items,
      summary,
      member,
      activateMember,
      add,
      setQty,
      remove,
      clear,
      isOpen,
      openCart: () => setOpen(true),
      closeCart: () => setOpen(false),
    }),
    [items, summary, member, activateMember, add, setQty, remove, clear, isOpen],
  );

  return <CartContext.Provider value={value}>{children}</CartContext.Provider>;
}

export function useCart(): CartContextValue {
  const context = useContext(CartContext);
  if (!context) throw new Error("useCart doit être utilisé dans CartProvider");
  return context;
}
