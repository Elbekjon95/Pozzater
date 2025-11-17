
export interface Pizza {
  id: string;
  nameKey: string; // Changed to nameKey
  descriptionKey: string; // Changed to descriptionKey
  price: number;
  imageUrl: string;
  isSpecial?: boolean;
}

export interface Testimonial {
  id: string;
  nameKey: string; // Changed to nameKey
  reviewKey: string; // Changed to reviewKey
  rating: number;
  avatarUrl: string;
}

export interface NavLink {
  nameKey: string; // Changed to nameKey
  href: string;
}

export interface Location {
  id: string;
  nameKey: string; // Changed to nameKey
  addressKey: string; // Changed to addressKey
  phone: string;
  mapLink: string;
}

export interface HeroSlideImage {
  src: string;
  alt: string;
  titleKey: string; // Changed to titleKey
  descriptionKey: string; // Changed to descriptionKey
}

export interface FreshIngredient {
  nameKey: string; // Changed to nameKey
  descriptionKey: string; // Changed to descriptionKey
  imageUrl: string;
}

export interface CartItem {
  id: string; // Unique ID for the cart item (e.g., pizza.id)
  pizza: Pizza;
  quantity: number;
}

export interface CartContextType {
  cartItems: CartItem[];
  totalItems: number;
  totalAmount: number;
  isCartOpen: boolean;
  addToCart: (pizza: Pizza, quantity?: number) => void;
  removeFromCart: (pizzaId: string) => void;
  updateQuantity: (pizzaId: string, quantity: number) => void;
  clearCart: () => void;
  openCart: () => void;
  closeCart: () => void;
}

export interface ToastMessage {
  id: string;
  message: string;
  type: 'success' | 'error' | 'info';
}

export interface ToastContextType {
  toasts: ToastMessage[]; // Added to expose active toasts
  showToast: (message: string, type?: 'success' | 'error' | 'info') => void;
}