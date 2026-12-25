import { createContext, useContext, useState, useEffect } from 'react';
import { translations } from './translations';

const LanguageContext = createContext(null);

export function LanguageProvider({ children }) {
  const [lang, setLang] = useState(() => {
    try {
      const saved = localStorage.getItem('plp_lang');
      return saved === 'en' || saved === 'id' ? saved : 'id';
    } catch {
      return 'id';
    }
  });

  useEffect(() => {
    try {
      localStorage.setItem('plp_lang', lang);
    } catch {
      // Ignore storage failures
    }
    document.documentElement.lang = lang;
  }, [lang]);

  const t = (key) => {
    const parts = key.split('.');
    let current = translations[lang];
    for (const part of parts) {
      if (current == null) return key;
      current = current[part];
    }
    return current ?? key;
  };

  // Helper to resolve bilingual objects { id: '...', en: '...' }
  const pick = (obj) => {
    if (obj == null) return '';
    if (typeof obj === 'string') return obj;
    return obj[lang] ?? obj.id ?? obj.en ?? '';
  };

  return (
    <LanguageContext.Provider value={{ lang, setLang, t, pick }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const ctx = useContext(LanguageContext);
  if (!ctx) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return ctx;
}
