
import React, { useEffect, useRef } from 'react';
import { useCart } from '../useCart';
import { useTranslation } from '../useTranslation';
import gsap from 'gsap';

const CartModal: React.FC = () => {
  const { cartItems, totalItems, totalAmount, isCartOpen, closeCart, removeFromCart, updateQuantity, clearCart } = useCart();
  const { t } = useTranslation();
  const modalRef = useRef<HTMLDivElement>(null);

  useEffect(() => {
    if (isCartOpen) {
      gsap.to(modalRef.current, { x: 0, opacity: 1, duration: 0.3, ease: 'power2.out' });
      document.body.style.overflow = 'hidden'; // Prevent scrolling body when modal is open
    } else {
      gsap.to(modalRef.current, { x: '100%', opacity: 0, duration: 0.3, ease: 'power2.in', onComplete: () => {
        document.body.style.overflow = ''; // Restore body scrolling
      }});
    }
  }, [isCartOpen]);

  if (!isCartOpen && gsap.getProperty(modalRef.current, "x") === "0") {
    // If not open but still visible (e.g., during initial render before useEffect kicks in), hide it.
    // This handles the initial state gracefully.
    gsap.set(modalRef.current, { x: '100%', opacity: 0 });
  }

  return (
    <div
      ref={modalRef}
      className={`fixed top-0 right-0 w-full md:w-96 h-full bg-neutral-900 shadow-2xl z-50 transform translate-x-full opacity-0`}
      style={{ willChange: 'transform, opacity' }}
      aria-modal="true"
      role="dialog"
      aria-labelledby="cart-modal-title"
    >
      <div className="flex flex-col h-full">
        <div className="p-6 border-b border-neutral-700 flex justify-between items-center">
          <h2 id="cart-modal-title" className="text-3xl font-bold text-emerald-500">{t('cart.title')} ({totalItems})</h2>
          <button
            onClick={closeCart}
            className="text-neutral-300 hover:text-emerald-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md p-1"
            aria-label={t('cart.close')}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M6 18L18 6M6 6l12 12"></path></svg>
          </button>
        </div>

        <div className="flex-grow p-6 overflow-y-auto">
          {cartItems.length === 0 ? (
            <p className="text-neutral-400 text-center text-lg mt-8">{t('cart.empty')}</p>
          ) : (
            <div className="space-y-6">
              {cartItems.map((item) => (
                <div key={item.id} className="flex items-center bg-neutral-800 rounded-lg p-4 shadow-md">
                  <img src={item.pizza.imageUrl} alt={t(item.pizza.nameKey)} className="w-20 h-20 object-cover rounded-md mr-4 flex-shrink-0" />
                  <div className="flex-grow">
                    <h3 className="text-lg font-semibold text-white">{t(item.pizza.nameKey)}</h3>
                    <p className="text-emerald-400 text-base font-medium">${item.pizza.price.toFixed(2)}</p>
                    <div className="flex items-center mt-2">
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity - 1)}
                        className="bg-neutral-700 text-white px-2 py-1 rounded-l-md hover:bg-neutral-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        aria-label="Decrease quantity"
                      >
                        -
                      </button>
                      <span className="bg-neutral-600 text-white px-3 py-1 text-sm font-medium">{item.quantity}</span>
                      <button
                        onClick={() => updateQuantity(item.id, item.quantity + 1)}
                        className="bg-neutral-700 text-white px-2 py-1 rounded-r-md hover:bg-neutral-600 transition-colors duration-200 focus:outline-none focus:ring-2 focus:ring-emerald-500"
                        aria-label="Increase quantity"
                      >
                        +
                      </button>
                      <button
                        onClick={() => removeFromCart(item.id)}
                        className="ml-4 text-red-400 hover:text-red-500 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-red-500 rounded-md p-1"
                        aria-label={t('cart.remove')}
                      >
                        <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 7l-.867 12.142A2 2 0 0116.138 21H7.862a2 2 0 01-1.995-1.858L5 7m5 4v6m4-6v6m1-10V4a1 1 0 00-1-1H9a1 1 0 00-1 1v3m1-3h6"></path></svg>
                      </button>
                    </div>
                  </div>
                  <span className="text-lg font-bold text-white ml-auto flex-shrink-0">${(item.pizza.price * item.quantity).toFixed(2)}</span>
                </div>
              ))}
            </div>
          )}
        </div>

        <div className="p-6 border-t border-neutral-700">
          <div className="flex justify-between items-center mb-4">
            <span className="text-xl font-bold text-white">{t('cart.total')}:</span>
            <span className="text-3xl font-extrabold text-emerald-500">${totalAmount.toFixed(2)}</span>
          </div>
          <button
            onClick={() => { /* Implement actual checkout logic here */ }}
            className="w-full px-6 py-3 bg-emerald-600 text-white font-bold rounded-full text-lg hover:bg-emerald-700 transition-all duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:ring-offset-2 focus:ring-offset-neutral-900 disabled:opacity-50 disabled:cursor-not-allowed"
            disabled={cartItems.length === 0}
          >
            {t('cart.checkout')}
          </button>
          {cartItems.length > 0 && (
            <button
              onClick={clearCart}
              className="mt-3 w-full px-6 py-3 bg-red-600 text-white font-bold rounded-full text-lg hover:bg-red-700 transition-all duration-300 transform hover:scale-105 shadow-lg focus:outline-none focus:ring-2 focus:ring-red-500 focus:ring-offset-2 focus:ring-offset-neutral-900"
            >
              {t('cart.clear')}
            </button>
          )}
        </div>
      </div>
    </div>
  );
};

export default CartModal;