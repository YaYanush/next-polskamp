"use client";

import React, { useState } from "react";
import { useLanguage } from "./LanguageContext"
import { FaChevronDown } from "react-icons/fa";

import styles from "./LanguageSwitcher.module.css";

const languages = {
  pl: {
    label: "Polski",
    flag: "https://flagcdn.com/w40/pl.png",
  },
  en: {
    label: "English",
    flag: "https://flagcdn.com/w40/gb.png",
  },
  es: {
    label: "Español",
    flag: "https://flagcdn.com/w40/es.png",
  },
};

export default function LanguageSwitcher() {
  const { language, changeLanguage } = useLanguage();
  const [open, setOpen] = useState(false);

  const toggleDropdown = () => setOpen((o) => !o);

  const handleChange = (lang) => {
    changeLanguage(lang);
    setOpen(false);
  };

  return (
    <div className={styles["langSwitcherContainer"]}>
      <button className={styles["langSwitcherButton"]} onClick={toggleDropdown}>
        <img
          src={languages[language].flag}
          alt={language}
          className={styles["langFlag"]}
        />
        <FaChevronDown style={{ marginLeft: 6 }} />
      </button>

      {open && (
        <ul className={styles["langDropdown"]}>
          {Object.entries(languages).map(([code, { label, flag }]) =>
            code !== language ? (
              <li
                key={code}
                className={styles["langItem"]}
                onClick={() => handleChange(code)}
              >
                <img src={flag} alt={code} className={styles["langFlagSmall"]} />
                {label}
              </li>
            ) : null
          )}
        </ul>
      )}
    </div>
  );
}
