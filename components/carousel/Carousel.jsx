"use client";

import React, { useState } from "react";
import styles from "./Carousel.module.css";
import Image from "next/image";

export default function ImageCarousel({ products = [] }) {
    
  const [currentIndex, setCurrentIndex] = useState(0);
  const [isThrottled, setIsThrottled] = useState(false);

  const visibleSlides = 4;

  const changeSlide = (newIndex) => {
    if (isThrottled) return;

    setIsThrottled(true);
    setTimeout(() => setIsThrottled(false), 0);

    setCurrentIndex(newIndex);
  };

  const nextSlide = () => {
    changeSlide((currentIndex + 1) % products.length);
  };

  const prevSlide = () => {
    changeSlide(currentIndex === 0 ? products.length - 1 : currentIndex - 1);
  };

  // Touch swipe handling
  let touchStartX = 0;
  let touchEndX = 0;

  const handleTouchStart = (e) => {
    touchStartX = e.touches[0].clientX;
  };

  const handleTouchMove = (e) => {
    touchEndX = e.touches[0].clientX;
  };

  const handleTouchEnd = () => {
    if (touchStartX - touchEndX > 50) nextSlide();
    else if (touchStartX - touchEndX < -50) prevSlide();
  };

  return (
    <div
      className={styles["carousel-container"]}
      onTouchStart={handleTouchStart}
      onTouchMove={handleTouchMove}
      onTouchEnd={handleTouchEnd}
    >
      {/* Left Arrow */}
      <button
        className={`${styles["arrow-carousel"]} ${styles["left-arrow"]}`}
        onClick={prevSlide}
        disabled={isThrottled}
      >
        &#10094;
      </button>

      {/* IMAGES */}
      <div className={styles["carousel-images"]}>
        {products
          .concat(products)
          .slice(currentIndex, currentIndex + visibleSlides)
          .map((product, index) => (
            <div key={index} className={styles["carousel-item"]}>
              <Image
                src={product.src}
                alt={product.name}
                width={250}
                height={250}
                className={styles["carousel-img"]}
              />
              <p className={styles["product-name"]}>{product.name}</p>
            </div>
          ))}
      </div>

      {/* Right Arrow */}
      <button
        className={`${styles["arrow-carousel"]} ${styles["right-arrow"]}`}
        onClick={nextSlide}
        disabled={isThrottled}
      >
        &#10095;
      </button>
    </div>
  );
}
