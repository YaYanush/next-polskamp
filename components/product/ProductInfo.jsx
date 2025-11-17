"use client";

import React from "react";
import ProductInfoHeader from "./ProductInfoHeader/ProductInfoHeader"
import ProductInfoSkelet from "./ProductInfoSkelet/ProductInfoSkelet";

import Link from "next/link";

import dataCategory from "../../app/data/dataCategory";
import dataProduct from "../../app/data/dataProduct";

import styles from "./ProductInfo.module.css"

export default function ProductInfo({ id }) {
  const currentId = parseInt(id);
  const totalCategories = dataCategory.length;

  const category = dataCategory.find((p) => p.id === currentId);
  const product = dataProduct.filter((p) => p.idCategory === category.id);

  const prevId = currentId > 1 ? currentId - 1 : null;
  const nextId = currentId < totalCategories ? currentId + 1 : 1;

  return (
    <div className={styles["productInfoApp"]}>
      {/* HEADER */}
      <ProductInfoHeader product={category} />

      {/* PRODUCT BODY */}
      <ProductInfoSkelet product={product} />

      {/* PAGINATION */}
      <div className={styles["pagination-container"]}>

        {/* LEFT ARROW */}
        {prevId && (
          <Link href={`/product/${prevId}`} className={styles["arrow"] + " " + styles["left-arrow"]}>
            &#10094;
          </Link>
        )}

        {/* THUMBNAILS */}
        <div className={styles["next_section"]}>

          {/* PREVIOUS */}
          {prevId && (
            <Link href={`/product/${prevId}`} className={styles["category-link"]}>
              <div className={styles["img-container"]}>
                <div className={styles["text-wrap"]}>
                  {dataCategory[prevId - 1].title}
                </div>
                <img
                  src={dataCategory[prevId - 1].img}
                  alt={dataCategory[prevId - 1].title}
                  className={styles["imgLink"]}
                />
              </div>
            </Link>
          )}

          {/* NEXT */}
          <Link href={`/product/${nextId}`} className={styles["category-link"]}>
            <div className={styles["img-container"]}>
              <div className={styles["text-wrap"]}>
                {dataCategory[nextId - 1].title}
              </div>
              <img
                src={dataCategory[nextId - 1].img}
                alt={dataCategory[nextId - 1].title}
                className={styles["imgLink"]}
              />
            </div>
          </Link>

        </div>

        {/* RIGHT ARROW */}
        <Link href={`/product/${nextId}`} className={styles["arrow"] + " " + styles["right-arrow"]}>
          &#10095;
        </Link>
      </div>
    </div>
  );
}
