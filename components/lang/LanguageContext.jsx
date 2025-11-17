"use client";

import { createContext, useContext, useState, useEffect } from "react";
import { translations } from "./locales";

const LanguageContext = createContext();

export function LanguageProvider({ children }) {
  const [language, setLanguage] = useState("en");
  const [loaded, setLoaded] = useState(false);

  // Загружаем язык ТОЛЬКО НА КЛИЕНТЕ
  useEffect(() => {
    const stored = localStorage.getItem("lang");
    if (stored) {
      setLanguage(stored);
    }
    setLoaded(true); // язык загружен → можно рендерить
  }, []);

  const changeLanguage = (lang) => {
    setLanguage(lang);
    localStorage.setItem("lang", lang);
  };

  const t = (key) => {
    if (!loaded) return ""; // пока язык не загружен → НЕ рендерим текст
    return translations[language][key] || key;
  };

  // Пока язык не загружен — ничего не рендерим,
  // чтобы не было расхождения сервер/клиент
  if (!loaded) return null;

  return (
    <LanguageContext.Provider value={{ language, changeLanguage, t }}>
      {children}
    </LanguageContext.Provider>
  );
}

export const useLanguage = () => useContext(LanguageContext);
