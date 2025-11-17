

import React from 'react';
import ReactDOM from 'react-dom/client';
import App from './App';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { ScrollToPlugin } from 'gsap/ScrollToPlugin';
import { LanguageProvider } from './LanguageContext';
import { CartProvider } from './CartContext'; // Import CartProvider
import { ToastProvider } from './ToastContext'; // Import ToastProvider

const rootElement = document.getElementById('root');
if (!rootElement) {
  throw new Error("Could not find root element to mount to");
}

// Register GSAP plugins globally once
gsap.registerPlugin(ScrollTrigger, ScrollToPlugin);

const root = ReactDOM.createRoot(rootElement);
root.render(
  <React.StrictMode>
    <LanguageProvider>
      <ToastProvider>
        <CartProvider>
          <App />
        </CartProvider>
      </ToastProvider>
    </LanguageProvider>
  </React.StrictMode>
);