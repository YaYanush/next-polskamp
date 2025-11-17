"use client";

import styles from "./Header.module.css";
import HeaderUp from "../headerUp/HeaderUp"

export default function Header() {
  return (
    <div className={styles["headerApp"]}>
      <HeaderUp />
    </div>
  );
}
