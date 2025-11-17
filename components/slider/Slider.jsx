"use client";

import React, { useEffect, useRef } from "react";
import Image from "next/image";

import { Swiper, SwiperSlide } from "swiper/react";
import { Navigation, Pagination, Autoplay } from "swiper/modules";

import "swiper/css";
import "swiper/css/navigation";
import "swiper/css/pagination";

import styles from "./Slider.module.css";

export default function Slider({ images }) {
  const swiperRef = useRef(null);

  // Reset slide when images change
  useEffect(() => {
    if (swiperRef.current) {
      swiperRef.current.swiper.slideTo(0);
    }
  }, [images]);

  // Manual prev/next handlers
  const handlePrev = () => {
    swiperRef.current?.swiper.slidePrev();
  };

  const handleNext = () => {
    swiperRef.current?.swiper.slideNext();
  };

  return (
    <div className={styles["slider-wrapper"]}>
      {/* LEFT ARROW */}
      <button className={styles["arrow-left"]} onClick={handlePrev}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M15 6L9 12L15 18" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>

      <Swiper
        ref={swiperRef}
        modules={[Navigation, Pagination]}
        pagination={{ clickable: true }}
        loop
        autoplay={{ delay: 3000 }}
        className={styles["slider-container"]}
      >
        {images.map((image, index) => (
          <SwiperSlide key={index}>
            <div className={styles["slide-wrapper"]}>
              <Image
                src={image}
                alt={`Slide ${index + 1}`}
                fill
                className={styles["slide-image"]}
                sizes="100%"
              />
            </div>
          </SwiperSlide>
        ))}
      </Swiper>

      {/* RIGHT ARROW */}
      <button className={styles["arrow-right"]} onClick={handleNext}>
        <svg width="32" height="32" viewBox="0 0 24 24" fill="none">
          <path d="M9 6L15 12L9 18" stroke="#fff" strokeWidth="2" strokeLinecap="round" strokeLinejoin="round"/>
        </svg>
      </button>
    </div>
  );
}
