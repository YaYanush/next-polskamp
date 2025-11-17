"use client";

import React from "react";
import Image from "next/image";
import { useLanguage } from "../lang/LanguageContext";
import * as images from "../../app/data/images";
import styles from "./History.module.css";

export default function History() {
  const { t } = useLanguage();

  return (
    <div className={styles["historyApp"]}>
      <div className={styles["historyContainer"]}>

        <img
          className={styles["sliderImg"]}
          src={images.img4en}
          alt="slider"
        />

        <div className={styles["wrapperTitleFormOrder"]}>
          <h1 className={styles["titleWarpperForm"]}>History</h1>
          <div className={styles["lineWrapperFormOrder"]} />
        </div>

        <div className={styles["textAreaHistory"]}>
          <div className={styles["container-textArea"]}>

            <p className={styles["pStyleHistory"]}>{t("history1")}</p>

            <div className={styles["containerImage"]}>
              <img
                src={images.history}
                alt="history"
                className={styles["historyimg"]}
              />
            </div>

            <p className={styles["pStyleHistory"]}>{t("history2")}</p>
            <p className={styles["pStyleHistory"]}>{t("history3")}</p>

          </div>
        </div>

      </div>
    </div>
  );
}
