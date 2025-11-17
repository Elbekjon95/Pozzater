
import { useContext } from 'react';
import { CartContext } from './CartContext';
import { CartContextType } from '../types'; // Corrected import path for CartContextType

export const useCart = (): CartContextType => {
  const context = useContext(CartContext);
  if (!context) {
    throw new Error('useCart must be used within a CartProvider');
  }
  return context;
};