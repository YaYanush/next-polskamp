"use client";

import { useLanguage } from "../../lang/LanguageContext"
import { motion } from "framer-motion";
import { useEffect, useState } from "react";

import styles from "./HeaderUp.module.css";

// Swiper
import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

// Images from our central file
import * as images from "../../../app/data/images"

// Mounted checker
const useHasMounted = () => {
  const [mounted, setMounted] = useState(false);
  useEffect(() => {
    setMounted(true);
  }, []);
  return mounted;
};

export default function HeaderUp() {
  const { t } = useLanguage();
  const mounted = useHasMounted();

  const sliderImages = [
    images.En6,
    images.En7,
    images.img1en,
    images.img2en,
    images.img3en,
    images.img4en,
    images.img5en,
  ];

  if (!mounted) return null;

  return (
    <div className={styles["main"]}>
      {/* SLIDER */}
      <div className={styles["slider-wrapper"]}>
        <Swiper
          modules={[Pagination, Autoplay]}
          navigation
          autoplay={{ delay: 3000 }}
          loop={true}
          slidesPerView="auto"
          className={styles["my-swiper"]}
        >
          {sliderImages.map((image, i) => (
            <SwiperSlide key={i} className={styles["custom-slide"]}>
              <img
                src={image}
                alt={`Slide ${i + 1}`}
                className={styles["slider-image"]}
              />
            </SwiperSlide>
          ))}
        </Swiper>
      </div>

      <div className={styles["circle1"]}></div>
      <div className={styles["circle2"]}></div>

      {/* TEXT BLOCK */}
      <motion.div
        className={styles["head"]}
        initial={{ x: -100, opacity: 0 }}
        animate={{ x: 0, opacity: 1 }}
        transition={{ type: "spring", stiffness: 80 }}
      >
        <motion.h1
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.2 }}
        >
          Polskamp<sup style={{ fontSize: "22px" }}>©</sup>
        </motion.h1>

        <motion.h2
          initial={{ x: -50, opacity: 0 }}
          animate={{ x: 0, opacity: 1 }}
          transition={{ delay: 0.4 }}
        >
          {t("poultry_prod")}
        </motion.h2>
      </motion.div>

      {/* INFO BOXES */}
      <div className={styles["flexbox"]}>
        <div className={styles["left"]}>
          <motion.div
            className={`${styles["b1"]} ${styles["box"]}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>90+</h1>
            <p>{t("countries")}</p>
          </motion.div>

          <motion.div
            className={`${styles["b2"]} ${styles["box"]}`}
            initial={{ opacity: 0, y: 40 }}
            animate={{ opacity: 1, y: 0 }}
          >
            <h1>{t("modern")}</h1>
            <p>{t("technol")}</p>
          </motion.div>
        </div>

        <motion.div
          className={styles["mid"]}
          initial={{ opacity: 0, y: 100 }}
          animate={{ opacity: 1, y: 0 }}
        >
          <img src={images.image13 ?? images.chicken_meat1} alt="face" />
        </motion.div>

        <motion.div
          className={styles["right"]}
          initial={{ opacity: 0, x: 50 }}
          animate={{ opacity: 1, x: 0 }}
        >
          <p>{t("title_desc")}</p>
        </motion.div>
      </div>

      {/* LABELS */}
      <motion.div
        className={styles["labeles_container"]}
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
      >
        <div className={styles["icon_wrapper"]}>
          <img src={images.quality} className={styles["labeles"]} />
          <img src={images.halal} className={styles["labeles"]} />
        </div>
      </motion.div>
    </div>
  );
}
