"use client";

import { useLanguage } from "../../lang/LanguageContext";
import { motion } from "framer-motion";
import Image from "next/image";
import styles from "./ProductInfoHeader.module.css";

export default function ProductInfoHeader({ product }) {
  const { language } = useLanguage();
  const lang = language.toUpperCase();

  return (
    <div className={styles["product-info-wrapper"]} key={product.id}>
      <h1 className={styles["product-title"]}>
        {product[`title${lang}`]}
      </h1>

      <div className={styles["product-content"]}>
        
        {/* LEFT — IMAGE */}
        <motion.div
          key={`img-${product.id}`}
          className={styles["product-image-box"]}
          initial={{ x: -100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 80,
            damping: 15,
            delay: 0.2,
          }}
        >
          <Image
            src={product.img}
            alt="product"
            width={400}
            height={400}
            className={styles["product-image"]}
          />
        </motion.div>

        {/* RIGHT — DESCRIPTION */}
        <motion.div
          key={`desc-${product.id}`}
          className={styles["product-description-box"]}
          initial={{ x: 100, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{
            type: "spring",
            stiffness: 120,
            damping: 15,
            delay: 0.4,
          }}
        >
          <p className={styles["product-description"]}>
            {product[`desc${lang}`]}
          </p>
        </motion.div>

      </div>

      <div className={styles["product-line"]} />
    </div>
  );
}
