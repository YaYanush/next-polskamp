"use client";

import { FaFilePdf } from "react-icons/fa";
import styles from "./PdfViewer.module.css";

const pdfFiles = [
  {
    title: "Mortadela and Pasta",
    file: "/files/pdf1.pdf",
  },
  {
    title: "Flyer",
    file: "/files/pdf2.pdf",
  },
];

export default function PdfViewer() {
  return (
    <div className={styles["pdf-viewer-container"]}>
      <h2 className={styles["pdf-header"]}>📄</h2>

      <div className={styles["pdf-list"]}>
        {pdfFiles.map((pdf, index) => (
          <div key={index} className={styles["pdf-card"]}>
            <div className={styles["pdf-info"]}>
              <FaFilePdf className={styles["pdf-icon"]} />
              <span className={styles["pdf-title"]}>{pdf.title}</span>
            </div>

            {/* Открытие PDF в новой вкладке */}
            <a
              href={pdf.file}
              target="_blank"
              rel="noopener noreferrer"
              className={styles["pdf-button"]}
            >
              Open
            </a>
          </div>
        ))}
      </div>
    </div>
  );
}
