"use client";

import { LanguageProvider } from "../components/lang/LanguageContext";

export default function LanguageWrapper({ children }) {
  return <LanguageProvider>{children}</LanguageProvider>;
}
