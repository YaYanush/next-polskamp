"use client";

import React, { useState, useEffect } from "react";
import styles from "./Navbar.module.css";
import Image from "next/image";
import Link from "next/link";
import { GiHamburgerMenu } from "react-icons/gi";
import { useLanguage } from "../lang/LanguageContext";
import dataCategory from "../../app/data/dataCategory";

export default function Navbar() {
  const [isClient, setIsClient] = useState(false);

  useEffect(() => {
    setIsClient(true); // компонент смонтировался → теперь можно показывать язык
  }, []);

  const [isMenuOpen, setIsMenuOpen] = useState(false);
  const [openSubmenu, setOpenSubmenu] = useState(null);

  const { t, language } = useLanguage();

  const toggleMenu = () => {
    setIsMenuOpen((prev) => !prev);
    setOpenSubmenu(null);
  };

  const toggleSubmenu = (key) => {
    setOpenSubmenu((prev) => (prev === key ? null : key));
  };

  if (!isClient) {
    // SSR-safe placeholder: рендерим пустой nav чтобы избежать mismatch
    return <header className={styles["header-up"]}></header>;
  }

  return (
    <header className={styles["header-up"]}>
      <div className={styles["header-up__container"]}>
        
        {/* logo */}
        <div className={styles["logoContainer"]}>
          <Link href="/" className={styles["header-up__logo"]}>
            <img
              src="/logo 1.png"
              alt="Polskamp Logo"
              
              className={styles["headerUpLogo"]}
            />
          </Link>
        </div>

        {/* burger */}
        <button className={styles["burger-btn"]} onClick={toggleMenu}>
          <GiHamburgerMenu />
        </button>

        {/* desktop nav */}
        <nav className={styles["nav-desktop"]}>
          <div className={styles["nav-item"]}>
            <span className={styles["nav-link"]}>{t("products")}</span>
            <div className={styles["nav-submenu"]}>
              {dataCategory.map((cat) => (
                <Link
                  key={cat.id}
                  href={`/product/${cat.id}`}
                  className={styles["submenu-link"]}
                >
                  {cat["title" + language.toUpperCase()]}
                </Link>
              ))}
            </div>
          </div>

          <div className={styles["nav-item"]}>
            <span className={styles["nav-link"]}>{t("factory")}</span>
            <div className={styles["nav-submenu"]}>
              <Link href="/history" className={styles["submenu-link"]}>
                {t("history")}
              </Link>
              <Link href="/technology" className={styles["submenu-link"]}>
                {t("technology")}
              </Link>
            </div>
          </div>

          <Link href="/contactForm" className={styles["nav-link"]}>
            {t("contact")}
          </Link>
          <Link href="/catalogs" className={styles["nav-link"]}>
            {t("catalogs")}
          </Link>
        </nav>

        {/* mobile */}
        <nav
          className={`${styles["burger-menu"]} ${isMenuOpen ? styles["open"] : ""}`}
        >
          <div className={styles["burger-item"]}>
            <p
              className={styles["burger-link"]}
              onClick={() => toggleSubmenu("produkty")}
            >
              {t("products")}
            </p>

            {openSubmenu === "produkty" && (
              <div className={styles["submenu"]}>
                {dataCategory.map((cat) => (
                  <Link
                    key={cat.id}
                    href={`/product/${cat.id}`}
                    className={styles["submenu-link"]}
                    onClick={toggleMenu}
                  >
                    {cat["title" + language.toUpperCase()]}
                  </Link>
                ))}
              </div>
            )}
          </div>

          <div className={styles["burger-item"]}>
            <p
              className={styles["burger-link"]}
              onClick={() => toggleSubmenu("zaklad")}
            >
              {t("factory")}
            </p>

            {openSubmenu === "zaklad" && (
              <div className={styles["submenu"]}>
                <Link
                  href="/history"
                  className={styles["submenu-link"]}
                  onClick={toggleMenu}
                >
                  {t("history")}
                </Link>

                <Link
                  href="/technology"
                  className={styles["submenu-link"]}
                  onClick={toggleMenu}
                >
                  {t("technology")}
                </Link>
              </div>
            )}
          </div>

          <Link href="/contactForm"  className={styles["burger-link"]}>
            {t("contact")}
          </Link>

          <Link href="/catalogs" className={styles["burger-link"]}>
            CATALOGS
          </Link>
        </nav>
      </div>
    </header>
  );
}
