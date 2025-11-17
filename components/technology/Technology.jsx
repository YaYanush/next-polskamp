"use client";

import React from "react";
import Film from "../film/Film"
import { useLanguage } from "../lang/LanguageContext"

// импортируем из общего файла
import * as images from "../../app/data/images";

import styles from "./Technology.module.css";

export default function Technology() {
  const { t } = useLanguage();

  return (
    <div className={styles["historyApp"]}>
      <div className={styles["historyContainer"]}>

        {/* SLIDER IMAGE */}
        <img
          className={styles["sliderImg"]}
          src={images.img4en}
          alt="slider"
        />

        {/* TITLE */}
        <div className={styles["wrapperTitleFormOrder"]}>
          <h1 className={styles["titleWarpperForm"]}>Technology</h1>
          <div className={styles["lineWrapperFormOrder"]} />
        </div>

        {/* VIDEO */}
        <Film videoSrc={images.video} />

        {/* TEXT CONTENT */}
        <div className={styles["textAreaHistory"]}>

          <p className={styles["pStyleHistory"]}>{t("tech1")}</p>

          <div className={styles["containerImage"]}>
            <img
              src={images.technologia}
              alt="technology"
              className={styles["historyimg"]}
            />
          </div>

          <p className={styles["pStyleHistory"]}>{t("tech2")}</p>
          <p className={styles["pStyleHistory"]}>{t("tech3")}</p>
          <p className={styles["pStyleHistory"]}>{t("tech4")}</p>

        </div>
      </div>
    </div>
  );
}
