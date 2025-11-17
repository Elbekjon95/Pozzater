
import React, { createContext, useState, useEffect, ReactNode, useCallback, useMemo } from 'react';
import { CartItem, CartContextType, Pizza } from './types';
import { useTranslation } from './useTranslation';
import { useToast } from './useToast';

export const CartContext = createContext<CartContextType | null>(null);

interface CartProviderProps {
  children: ReactNode;
}

export const CartProvider: React.FC<CartProviderProps> = ({ children }) => {
  const [cartItems, setCartItems] = useState<CartItem[]>(() => {
    try {
      const storedCart = localStorage.getItem('pizzaCart');
      return storedCart ? JSON.parse(storedCart) : [];
    } catch (error) {
      console.error("Failed to parse cart from localStorage:", error);
      return [];
    }
  });
  const [isCartOpen, setIsCartOpen] = useState(false);
  const { t } = useTranslation();
  const { showToast } = useToast();

  useEffect(() => {
    try {
      localStorage.setItem('pizzaCart', JSON.stringify(cartItems));
    } catch (error) {
      console.error("Failed to save cart to localStorage:", error);
    }
  }, [cartItems]);

  const totalItems = useMemo(() => cartItems.reduce((sum, item) => sum + item.quantity, 0), [cartItems]);
  const totalAmount = useMemo(() => cartItems.reduce((sum, item) => sum + item.pizza.price * item.quantity, 0), [cartItems]);

  const addToCart = useCallback((pizza: Pizza, quantity: number = 1) => {
    setCartItems((prevItems) => {
      const existingItem = prevItems.find((item) => item.id === pizza.id);
      if (existingItem) {
        return prevItems.map((item) =>
          item.id === pizza.id ? { ...item, quantity: item.quantity + quantity } : item
        );
      } else {
        return [...prevItems, { id: pizza.id, pizza, quantity }];
      }
    });
    showToast(t('toast.itemAdded', { itemName: t(pizza.nameKey) }), 'success');
  }, [t, showToast]);

  const removeFromCart = useCallback((pizzaId: string) => {
    setCartItems((prevItems) => {
      const itemToRemove = prevItems.find(item => item.id === pizzaId);
      if (itemToRemove) {
        showToast(t('toast.itemRemoved', { itemName: t(itemToRemove.pizza.nameKey) }), 'info');
      }
      return prevItems.filter((item) => item.id !== pizzaId);
    });
  }, [t, showToast]);

  const updateQuantity = useCallback((pizzaId: string, quantity: number) => {
    setCartItems((prevItems) => {
      if (quantity <= 0) {
        const itemToRemove = prevItems.find(item => item.id === pizzaId);
        if (itemToRemove) {
          showToast(t('toast.itemRemoved', { itemName: t(itemToRemove.pizza.nameKey) }), 'info');
        }
        return prevItems.filter((item) => item.id !== pizzaId);
      }
      const updatedItems = prevItems.map((item) =>
        item.id === pizzaId ? { ...item, quantity } : item
      );
      const itemToUpdate = updatedItems.find(item => item.id === pizzaId);
      if (itemToUpdate) {
        showToast(t('toast.quantityUpdated', { itemName: t(itemToUpdate.pizza.nameKey) }), 'info');
      }
      return updatedItems;
    });
  }, [t, showToast]);

  const clearCart = useCallback(() => {
    setCartItems([]);
    showToast(t('toast.cartCleared'), 'info');
  }, [t, showToast]);

  const openCart = useCallback(() => setIsCartOpen(true), []);
  const closeCart = useCallback(() => setIsCartOpen(false), []);

  const contextValue = useMemo(() => ({
    cartItems,
    totalItems,
    totalAmount,
    isCartOpen,
    addToCart,
    removeFromCart,
    updateQuantity,
    clearCart,
    openCart,
    closeCart,
  }), [cartItems, totalItems, totalAmount, isCartOpen, addToCart, removeFromCart, updateQuantity, clearCart, openCart, closeCart]);

  return (
    <CartContext.Provider value={contextValue}>
      {children}
    </CartContext.Provider>
  );
};