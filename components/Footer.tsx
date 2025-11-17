

import React from 'react';
import { NAV_LINKS } from '../constants';
import { useTranslation } from '../useTranslation'; // Import useTranslation

const Footer: React.FC = () => {
  const { t } = useTranslation(); // Use the translation hook

  return (
    <footer className="bg-neutral-900 text-white py-12 px-6">
      <div className="container mx-auto grid grid-cols-1 md:grid-cols-3 gap-8 text-center md:text-left">
        {/* Brand Info */}
        <div>
          <h3 className="text-3xl font-bold text-emerald-500 mb-4">{t('navbar.brand')}</h3>
          <p className="text-neutral-400 leading-relaxed max-w-sm mx-auto md:mx-0">
            {t('footer.tagline')}
          </p>
        </div>

        {/* Quick Links */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">{t('footer.quickLinks')}</h4>
          <ul className="space-y-2">
            {NAV_LINKS.map((link) => (
              <li key={link.nameKey}>
                <a
                  href={link.href}
                  className="text-neutral-400 hover:text-emerald-500 transition-colors duration-300"
                >
                  {t(link.nameKey)}
                </a>
              </li>
            ))}
          </ul>
        </div>

        {/* Contact Info */}
        <div>
          <h4 className="text-xl font-semibold text-white mb-4">{t('footer.contactUs')}</h4>
          <p className="text-neutral-400 mb-2">{t('footer.address')}</p>
          <p className="text-neutral-400 mb-2">{t('footer.email')}</p>
          <p className="text-neutral-400">{t('footer.phone')}</p>
          <div className="flex justify-center md:justify-start space-x-4 mt-6">
            <a href="#" aria-label="Facebook" className="text-neutral-400 hover:text-emerald-500 transition-colors duration-300">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M19 0h-14c-2.761 0-5 2.239-5 5v14c0 2.761 2.239 5 5 5h14c2.762 0 5-2.239 5-5v-14c0-2.761-2.238-5-5-5zm-3 7h-2c-1.077 0-1.224.582-1.224 1.189v1.543h3.048l-.418 3.109h-2.63v7.059h-3.238v-7.059h-2.668v-3.109h2.668v-2.279c0-2.222 1.487-3.465 3.569-3.465h2.518v3z"/></svg>
            </a>
            <a href="#" aria-label="Twitter" className="text-neutral-400 hover:text-emerald-500 transition-colors duration-300">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M24 4.557c-.883.392-1.832.656-2.828.775 1.017-.609 1.791-1.574 2.153-2.723-.95.558-2.003.96-3.124 1.185-.897-.957-2.175-1.556-3.593-1.556-3.593 0-6.492 2.901-6.492 6.492 0 .509.058 1.007.162 1.488-5.39-.272-10.187-2.868-13.387-6.815-.561.968-.881 2.09-.881 3.321 0 2.272 1.159 4.264 2.915 5.466-.677-.021-1.401-.208-2.002-.559v.083c0 3.15 2.24 5.767 5.207 6.365-.583.161-1.205.247-1.849.247-.455 0-.898-.044-1.328-.127.828 2.586 3.235 4.474 6.079 4.526-2.227 1.745-5.045 2.784-8.107 2.784-.533 0-1.05-.034-1.56-.098 2.887 1.855 6.368 2.939 10.05 2.939 12.065 0 18.674-10.003 18.674-18.674 0-.302-.006-.605-.015-.905.748-.538 1.397-1.22 1.917-2z"/></svg>
            </a>
            <a href="#" aria-label="Instagram" className="text-neutral-400 hover:text-emerald-500 transition-colors duration-300">
              <svg className="w-7 h-7" fill="currentColor" viewBox="0 0 24 24"><path d="M12 2.163c3.204 0 3.584.012 4.85.07 3.252.148 4.771 1.691 4.919 4.919.058 1.265.07 1.645.07 4.85s-.012 3.584-.07 4.85c-.149 3.225-1.664 4.771-4.919 4.919-1.266.058-1.644.07-4.85.07s-3.583-.012-4.85-.07c-3.251-.149-4.771-1.691-4.919-4.919-.058-1.265-.07-1.644-.07-4.85s.012-3.583.07-4.85c.149-3.227 1.664-4.771 4.919-4.919 1.266-.057 1.645-.07 4.85-.07zm0-2.163c-3.259 0-3.667.014-4.947.072-4.358.21-6.78 2.618-6.99 6.99-.059 1.281-.073 1.689-.073 4.948s.014 3.668.072 4.947c.21 4.358 2.618 6.78 6.99 6.99 1.281.058 1.689.072 4.948.072s3.668-.014 4.947-.072c4.354-.21 6.782-2.618 6.99-6.99.058-1.281.073-1.689.073-4.948s-.014-3.667-.072-4.947c-.209-4.358-2.617-6.78-6.99-6.99-1.28-.059-1.688-.073-4.947-.073zm0 5.838c-3.403 0-6.162 2.759-6.162 6.162s2.759 6.163 6.162 6.163 6.162-2.759 6.162-6.163c0-3.403-2.759-6.162-6.162-6.162zm0 10.162c-2.209 0-4-1.791-4-4s1.791-4 4-4 4 1.791 4 4-1.791 4-4 4zm6.406-11.845c-.796 0-1.441.645-1.441 1.44s.645 1.44 1.441 1.44c.795 0 1.439-.645 1.439-1.44s-.644-1.44-1.439-1.44z"/></svg>
            </a>
          </div>
        </div>
      </div>

      <div className="border-t border-neutral-700 mt-12 pt-8 text-center text-neutral-500 text-sm">
        &copy; {new Date().getFullYear()} {t('footer.copyright')}
      </div>
    </footer>
  );
};

export default Footer;