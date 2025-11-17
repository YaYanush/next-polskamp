import Image from "next/image";
import styles from "./Footer.module.css";

export default function Footer() {
  return (
    <footer className={styles["footerContainer"]}>
      <div className={styles["footerMain"]}>
        
        {/* Left: Logo */}
        <div className={styles["footerLeft"]}>
          <div className={styles["img_footer"]}>
            <Image
              src="/logo 1.png"
              alt="Polskamp logo"
              width={140}
              height={40}
            />
          </div>
        </div>

        <div className={styles["footerRight"]}>
          <h3 className={styles["footerTitle"]}>Dane firmy</h3>

          <p>Polskamp Spółka akcyjna</p>
          <p>ul. Bosmańska 23</p>
          <p>05-462 Duchnów</p>
          <p>Polska</p>
          <p>+48 22 780 25 10</p>
          <p>
            <a href="mailto:polskamp@polskamp.pl">polskamp@polskamp.pl</a>
          </p>
        </div>

      </div>

      <div className={styles["footerBottom"]}>
        © Copyright by Polskamp 2025
      </div>
    </footer>
  );
}
