"use client";

import React from "react";
import styles from "./Contact.module.css";

export default function SkeletDataDepartament({ name, line1, line2, line3 }) {
  return (
    <div className={styles["settingLeftGridTitle"]}>
      <div className={styles["leftGridContainertitle"]}>
        <h3 className={styles["titleContainerH3"]}>{name}</h3>
      </div>

      <div className={styles["lineContainerGrid"]}>
        <p className={styles["txtLineContainer"]}>{line1}</p>
        <p className={styles["txtLineContainer"]}>{line2}</p>
        <p className={styles["txtLineContainer"]}>{line3}</p>
      </div>
    </div>
  );
}
