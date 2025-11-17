"use client";

import styles from "./Body.module.css";
import { motion } from "framer-motion";
import { useLanguage } from "../lang/LanguageContext";
import Image from "next/image";

// IMPORT COMPONENTS
import SkeletCart from "../skeletCart/skeletCart";
import Carousel from "../carousel/Carousel";
import Map from "../map/Map"
import Film from "../film/Film";
import ProductInfoSkelet from "../product/ProductInfoSkelet/ProductInfoSkelet";

// IMPORT DATA
import dataProduct from "../../app/data/dataProduct";
import * as images from "../../app/data/images"

export default function Body() {
  const { t } = useLanguage();

  // ⭐ PACKING
  const methods = [
    { name: "Polyblocks", image: images.polyblocks },
    { name: "Cartons", image: images.cartons },
  ];

  // ⭐ PRODUCTS FOR SLIDER
  const products = [
    { src: images.c1, name: "Hot dogs" },
    { src: images.c2, name: "Breaded chicken products" },
    { src: images.c3, name: "Hot dogs" },
    { src: images.c4, name: "Sausages" },
    { src: images.c5, name: "Breaded chicken products" },
    { src: images.c6, name: "Chicken nuggets" },
    { src: images.c7, name: "Breaded chicken products" },
  ];

  // ⭐ 3 products for ProductInfoSkelet
  const firstProducts = dataProduct.slice(0, 3);

  return (
    <div className={styles["bodyApp"]}>
      <div className={styles["bodyContainer"]}>
        
        {/* TOP TITLE */}
        <motion.div
          className={styles["prodDescription"]}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <span className={styles["ourProducts"]}>{t("polskamp_meat")}</span>
        </motion.div>

        {/* FIRST 3 PRODUCTS */}
        <div style={{ marginTop: "10%" }}>
          <ProductInfoSkelet product={firstProducts} />
        </div>

        {/* OUR PRODUCTS TITLE */}
        <div>
          <h1 className={styles["bodyTitle"]}>{t("our_prod")}</h1>
        </div>

        {/* PRODUCTS GRID */}
        <motion.div
          className={styles["gridBodyContainer"]}
          initial="hidden"
          whileInView="visible"
          viewport={{ once: true }}
          variants={{
            visible: { transition: { staggerChildren: 0.15 } },
          }}
        >
          {/* MAIN PRODUCT 1 */}
          <motion.div
            variants={{
              hidden: { opacity: 0, y: 30 },
              visible: { opacity: 1, y: 0 },
            }}
            transition={{ type: "spring", stiffness: 100, damping: 14 }}
            style={{ display: "flex", justifyContent: "center" }}
          >
            <SkeletCart
              id={1}
              img={images.p1_1}
              title={t("chicken_msm")}
              desc={t("mech_sep")}
            />
          </motion.div>

          {/* OTHER PRODUCTS */}
          <div className={styles["gridBodyContainerTwo"]}>
            {[images.p2, images.p3, images.p4, images.p5].map((img, i) => (
              <motion.div
                key={i}
                variants={{
                  hidden: { opacity: 0, y: 30 },
                  visible: { opacity: 1, y: 0 },
                }}
                transition={{
                  type: "spring",
                  stiffness: 100,
                  damping: 14,
                  delay: 0.2 + i * 0.1,
                }}
              >
                <SkeletCart
                  id={i + 2}
                  img={img}
                  title={t(["chicken", "Mortadella", "sausages", "delicies"][i])}
                  desc={t(
                    [
                      "minced_chicken",
                      "mortadella_desc",
                      "sausages_desc",
                      "delicies_desc",
                    ][i]
                  )}
                />
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* PACKING METHODS */}
        <motion.div
          className={styles["packing-container"]}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h2 className={styles["packing-title"]}>{t("packing_methods")}</h2>

          <div className={styles["packing-grid"]}>
            {methods.map((method, index) => (
              <motion.div
                key={index}
                className={styles["packing-card"]}

                initial={{ opacity: 0, scale: 0.9 }}
                whileInView={{ opacity: 1, scale: 1 }}
                transition={{ duration: 0.4, delay: index * 0.15 }}
                viewport={{ once: true }}
              >
                <Image
                  src={method.image}
                  alt={method.name}
                  width={140}
                  height={140}
                  className={styles["packing-image"]}
                />
                <div className={styles["packing-name"]}>{method.name}</div>
              </motion.div>
            ))}
          </div>
        </motion.div>

        {/* APPLICATIONS */}
        <motion.div
          style={{ marginTop: "30px", marginBottom: "40px" }}
          className={styles["prodDescription"]}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h1 className={styles["bodyTitle"]}>{t("applications")}</h1>
          <span className={styles["ourProducts"]}>{t("applications_desc")}</span>
        </motion.div>

        {/* CAROUSEL */}
        <motion.div
          className={styles["carousel-container"]}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Carousel products={products} />
        </motion.div>

        {/* PRODUCTION PROCESS */}
        <motion.div
          style={{ marginTop: "80px" }}
          className={styles["prodDescription"]}
          initial={{ opacity: 0, y: 30 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <h1 className={styles["bodyTitle"]}>{t("prod_process")}</h1>
          <span className={styles["ourProducts"]}>{t("prod_process_desc")}</span>
        </motion.div>

        <Film videoSrc={images.video} />

        {/* CONTACT */}
        <motion.div
          className={styles["contact-us"]}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.2, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <p className={styles["contact-us-label"]}>{t("contact_us")}</p>
          <span>{t("contact_desc")}</span>
        </motion.div>

        <motion.div
          className={styles["contact-info"]}
          initial={{ opacity: 0 }}
          whileInView={{ opacity: 1 }}
          transition={{ delay: 0.4, duration: 0.6 }}
          viewport={{ once: true }}
        >
          <div className={styles["contact-item"]}>
            <span>+48 22 780 25 00</span>
          </div>
          <div className={styles["contact-item"]}>
            <span>polskamp@polskamp.pl</span>
          </div>
        </motion.div>

        {/* PHOTOS */}
        <motion.div
          className={styles["photo-section"]}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.6 }}
          viewport={{ once: true }}
        >
          <Image
            src={images.tablica}
            alt="Production 1"
            width={600}
            height={400}
            className={styles["photo-item"]}
          />
          <Image
            src={images.tablica1}
            alt="Production 2"
            width={600}
            height={400}
            className={styles["photo-item"]}
          />
        </motion.div>

        {/* MAP */}
        <motion.div
          className={styles["map-wrapper"]}
          initial={{ opacity: 0, y: 40 }}
          whileInView={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.8 }}
          viewport={{ once: true }}
        >
          <Map />
        </motion.div>
      </div>
    </div>
  );
}
