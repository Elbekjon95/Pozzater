
import React, { useState, useEffect, useCallback } from 'react';
import { NavLink } from '../types';
import { NAV_LINKS } from '../constants';
import gsap from 'gsap';
import { ScrollTrigger } from 'gsap/ScrollTrigger';
import { useTranslation } from '../useTranslation';
import { useCart } from '../useCart'; // Import useCart

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);
  const { t, changeLanguage, currentLanguage } = useTranslation();
  const { totalItems, openCart } = useCart(); // Use totalItems and openCart from useCart hook

  const handleScrollTo = useCallback((event: React.MouseEvent<HTMLAnchorElement>, href: string) => {
    event.preventDefault();
    const targetElement = document.querySelector(href);
    if (targetElement) {
      const offsetTop = targetElement.getBoundingClientRect().top + window.pageYOffset;
      gsap.to(window, { duration: 1.2, scrollTo: { y: offsetTop, autoKill: false }, ease: 'power3.inOut' });
      setIsOpen(false); // Close mobile menu after clicking a link
    }
  }, []);

  const handleLanguageChange = useCallback((event: React.ChangeEvent<HTMLSelectElement>) => {
    changeLanguage(event.target.value);
  }, [changeLanguage]);

  useEffect(() => {
    // GSAP plugins are now registered globally in index.tsx
    // No need to register them here.
  }, []);

  return (
    <nav className="fixed w-full z-50 bg-neutral-900 bg-opacity-90 shadow-lg backdrop-blur-sm">
      <div className="container mx-auto px-6 py-4 flex justify-between items-center">
        <a href="#home" onClick={(e) => handleScrollTo(e, '#home')} className="text-3xl font-bold text-emerald-600 hover:text-emerald-700 transition-colors duration-300">
          {t('navbar.brand')}
        </a>

        {/* Desktop Navigation */}
        <div className="hidden md:flex space-x-8 items-center">
          {NAV_LINKS.map((link: NavLink) => (
            <a
              key={link.nameKey}
              href={link.href}
              onClick={(e) => handleScrollTo(e, link.href)}
              className="text-lg font-medium text-neutral-300 hover:text-emerald-600 transition-colors duration-300 relative group"
            >
              {t(link.nameKey)}
              <span className="absolute left-0 bottom-0 w-0 h-0.5 bg-emerald-600 transition-all duration-300 group-hover:w-full"></span>
            </a>
          ))}
          {/* Language Selector for Desktop */}
          <div className="relative ml-4">
            <select
              onChange={handleLanguageChange}
              value={currentLanguage}
              className="appearance-none bg-neutral-800 text-white py-2 px-4 rounded-md focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300 cursor-pointer"
              aria-label={t('navbar.languageSelectorLabel')}
            >
              <option value="en">{t('languages.enShort')}</option>
              <option value="ru">{t('languages.ruShort')}</option>
              <option value="uz">{t('languages.uzShort')}</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-2 text-white">
              <svg className="fill-current h-4 w-4" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
          {/* Cart Icon for Desktop */}
          <button
            onClick={openCart}
            className="ml-4 relative text-neutral-300 hover:text-emerald-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md p-2"
            aria-label={t('navbar.cart')}
          >
            <svg className="w-8 h-8" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 4a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-5 w-5 flex items-center justify-center animate-bounce-custom">
                {totalItems}
              </span>
            )}
          </button>
        </div>

        {/* Mobile Menu Button */}
        <div className="md:hidden flex items-center">
          {/* Language Selector for Mobile */}
          <div className="relative mr-4">
            <select
              onChange={handleLanguageChange}
              value={currentLanguage}
              className="appearance-none bg-neutral-800 text-white py-1 px-3 rounded-md text-sm focus:outline-none focus:ring-2 focus:ring-emerald-500 transition-all duration-300 cursor-pointer"
              aria-label={t('navbar.languageSelectorLabel')}
            >
              <option value="en">{t('languages.enShort')}</option>
              <option value="ru">{t('languages.ruShort')}</option>
              <option value="uz">{t('languages.uzShort')}</option>
            </select>
            <div className="pointer-events-none absolute inset-y-0 right-0 flex items-center px-1 text-white">
              <svg className="fill-current h-3 w-3" xmlns="http://www.w3.org/2000/svg" viewBox="0 0 20 20"><path d="M9.293 12.95l.707.707L15.657 8l-1.414-1.414L10 10.828 5.757 6.586 4.343 8z"/></svg>
            </div>
          </div>
          {/* Cart Icon for Mobile */}
          <button
            onClick={openCart}
            className="relative text-neutral-300 hover:text-emerald-600 transition-colors duration-300 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md p-2 mr-2"
            aria-label={t('navbar.cart')}
          >
            <svg className="w-7 h-7" fill="none" stroke="currentColor" viewBox="0 0 24 24" xmlns="http://www.w3.org/2000/svg"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M3 3h2l.4 2M7 13h10l4-8H5.4M7 13L5.4 5M7 13l-2.293 2.293c-.63.63-.184 1.707.707 1.707H17m0 0a2 2 0 100 4 2 2 0 000-4zm-8 4a2 2 0 11-4 0 2 2 0 014 0z"></path></svg>
            {totalItems > 0 && (
              <span className="absolute -top-1 -right-1 bg-red-500 text-white text-xs font-bold rounded-full h-4 w-4 flex items-center justify-center animate-bounce-custom">
                {totalItems}
              </span>
            )}
          </button>
          <button onClick={() => setIsOpen(!isOpen)} className="text-neutral-300 hover:text-emerald-600 focus:outline-none focus:ring-2 focus:ring-emerald-500 rounded-md p-2">
            <svg
              className="w-8 h-8"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
              xmlns="http://www.w3.org/2000/svg"
            >
              {isOpen ? (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M6 18L18 6M6 6l12 12"
                ></path>
              ) : (
                <path
                  strokeLinecap="round"
                  strokeLinejoin="round"
                  strokeWidth="2"
                  d="M4 6h16M4 12h16m-7 6h7"
                ></path>
              )}
            </svg>
          </button>
        </div>
      </div>

      {/* Mobile Menu */}
      {isOpen && (
        <div className="md:hidden bg-neutral-900 bg-opacity-95 py-4 shadow-inner">
          <div className="flex flex-col items-center space-y-4">
            {NAV_LINKS.map((link: NavLink) => (
              <a
                key={link.nameKey}
                href={link.href}
                onClick={(e) => handleScrollTo(e, link.href)}
                className="text-xl font-medium text-neutral-300 hover:text-emerald-600 transition-colors duration-300 w-full text-center py-2"
              >
                {t(link.nameKey)}
              </a>
            ))}
          </div>
        </div>
      )}
    </nav>
  );
};

export default Navbar;