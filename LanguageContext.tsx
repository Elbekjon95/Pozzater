
import React, { createContext, useState, useEffect, ReactNode, useCallback } from 'react';
import { resources, Translations } from './i18n';

// Define the shape of the context value
interface LanguageContextType {
  currentLanguage: string;
  changeLanguage: (lang: string) => void;
  t: (key: string, options?: Record<string, string | number>) => string;
}

// Create the context with a default (null) value
export const LanguageContext = createContext<LanguageContextType | null>(null);

// LanguageProvider component
interface LanguageProviderProps {
  children: ReactNode;
}

export const LanguageProvider: React.FC<LanguageProviderProps> = ({ children }) => {
  const [currentLanguage, setCurrentLanguage] = useState<string>(() => {
    // Initialize language from localStorage or default to 'en'
    return localStorage.getItem('appLanguage') || 'en';
  });

  // Function to change the language
  const changeLanguage = useCallback((lang: string) => {
    if (resources[lang]) {
      setCurrentLanguage(lang);
      localStorage.setItem('appLanguage', lang);
    } else {
      console.warn(`Language '${lang}' not supported.`);
    }
  }, []);

  // Translation function
  const t = useCallback((key: string, options?: Record<string, string | number>): string => {
    const translation = resources[currentLanguage]?.[key] || resources.en[key] || key;
    if (options) {
      return Object.keys(options).reduce((acc, optKey) => {
        return acc.replace(new RegExp(`{{\\s*${optKey}\\s*}}`, 'g'), String(options[optKey]));
      }, translation);
    }
    return translation;
  }, [currentLanguage]);

  // Effect to update document language attribute
  useEffect(() => {
    document.documentElement.lang = currentLanguage;
  }, [currentLanguage]);

  return (
    <LanguageContext.Provider value={{ currentLanguage, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
};
