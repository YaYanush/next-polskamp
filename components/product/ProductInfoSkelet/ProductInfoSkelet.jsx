"use client";

import React from "react";
import { motion } from "framer-motion";
import { useLanguage } from "../../lang/LanguageContext"

import Slider from "../../slider/Slider";

import styles from "./ProductInfoSkelet.module.css";

export default function ProductInfoSkelet({ product }) {
  const { t, language } = useLanguage();

  return (
    <>
      {product.map((prod) => (
        <motion.div
          key={prod.id}
          className={styles["productInfoSkeletApp"]}
          initial={{ opacity: 0, y: 50 }}
          whileInView={{ opacity: 1, y: 0 }}
          viewport={{ once: true, amount: 0.2 }}
          transition={{
            type: "spring",
            stiffness: 70,
            damping: 12,
            delay: 0.15,
          }}
        >
          <div className={styles["title_product"]}>
            {prod[`nameCategory${language.toUpperCase()}`]}
          </div>

          <div className={styles["slider_and_specs"]}>
            {/* SLIDER */}
            <div className={styles["slider_container"]}>
              <Slider images={prod.imgCategory} />
            </div>

            {/* SPECS */}
            <div className={styles["specs_container"]}>
              {/* BLOCK 1 */}
              <div className={styles["spec_block"]}>
                <div className={styles["spec"]}></div>
                <h1 className={styles["spec_title"]}>
                  {prod.idCategory === 1
                    ? <p>{t("chemical_analyses")}</p>
                    : <p>{t("nutritional_value")}</p>
                  }
                    
                </h1>
                <p className={styles["spec_text"]}>
                  {prod[`textValue${language.toUpperCase()}`]}
                </p>
              </div>

              {/* BLOCK 2 */}
              <div className={styles["spec_block"]}>
                <h1 className={styles["spec_title"]}>
                  {prod.idCategory === 1 ? <p>{t("blocks")}</p> : <p>{t("single_pack")}</p>}
                </h1>
                <p className={styles["spec_text"]}>
                  {prod[`textPackage${language.toUpperCase()}`]}
                </p>
              </div>

              {/* BLOCK 3 */}
              <div className={styles["spec_block"]}>
                <h1 className={styles["spec_title"]}>{t("collective_pack")}</h1>
                <p className={styles["spec_text"]}>
                  {prod[`textPackaging${language.toUpperCase()}`]}
                </p>
              </div>
            </div>
          </div>
        </motion.div>
      ))}
    </>
  );
}
