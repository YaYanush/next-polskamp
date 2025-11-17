"use client";

import React from "react";
import styles from "./Film.module.css";

const Film = ({ videoSrc }) => {
  return (
    <div className={styles["video-background-container"]}>
      <video
        className={styles["background-video"]}
        src={"/img/video.mp4"}
        autoPlay
        loop
        muted
        playsInline
        preload="auto"
      />
      <div className={styles["video-overlay"]}></div>
    </div>
  );
};

export default Film;
