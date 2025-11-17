"use client";

import React from "react";
import styles from "./skeletCart.module.css"
import { IoIosArrowForward } from "react-icons/io";
import Link from "next/link";
import Image from "next/image";

export default function SkeletCart({ id, img, title, desc }) {
  const isBase = id === 1;

  return (
    <div className={isBase ? styles["skeletAppBase"] : styles["skeletApp"]}>
      <Link href={`/product/${id}`}>
        <div className={styles["skeletContainer"]}>
          
          <Image
            src={img}
            alt="product"
            width={200}
            height={250}
            className={isBase ? styles["skeletImgBase"] : styles["skeletImg"]}
          />

          <div
            className={
              isBase
                ? styles["skeletInfoContainerBase"]
                : styles["skeletInfoContainer"]
            }
          >
            <h1
              className={
                isBase ? styles["skeletTitleBase"] : styles["skeletTitle"]
              }
            >
              {title}
            </h1>

            <p
              className={
                isBase
                  ? styles["skeletDescriptionBase"]
                  : styles["skeletDescription"]
              }
            >
              {desc}
            </p>
          </div>

          <div className={styles["skeletButtonContainer"]}>
            <button
              className={
                isBase ? styles["skeletButtonBase"] : styles["skeletButton"]
              }
            >
              MORE INFO
            </button>

            <IoIosArrowForward className={styles["iconSkelet"]} />
          </div>
        </div>
      </Link>
    </div>
  );
}
