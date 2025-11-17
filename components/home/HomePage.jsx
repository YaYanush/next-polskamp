"use client";

import styles from "./HomePage.module.css";
import Header from "./header/Header"
import Body from "../body/Body"
//import Footer from "../footer/Footer";

export default function HomePage() {
  return (
    <div className={styles["appHomePage"]}>
      <div className={styles["containerAppHomePage"]}>
        <Header />
        <Body />
        {/*<Footer />*/}
      </div>
    </div>
  );
}
