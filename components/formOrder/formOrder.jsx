"use client";

import React from "react";
import Input from "../input/Input"
import styles from "./FormOrder.module.css";

export default function FormOrder() {
  return (
    <div className={styles["formOrderApp"]}>
      <div className={styles["formOrderContainer"]}>
        <div className={styles["mainFormOrder"]}>
          
          <div className={styles["wrapperTitleFormOrder"]}>
            <h1 className={styles["titleWarpperForm"]}>Order</h1>
            <div className={styles["lineWrapperFormOrder"]} />
            
            <h3 className={styles["txtTitleWrapper"]}>
              Please refer to our general terms of cooperation and supplies:
              General Terms and Cooperation
            </h3>
          </div>

          <div className={styles["settingInputs"]}>
            <Input />
          </div>

        </div>
      </div>
    </div>
  );
}
