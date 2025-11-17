"use client";

import styles from "./Map.module.css";
import dynamic from "next/dynamic";
import "leaflet/dist/leaflet.css";

// Динамические компоненты React-Leaflet
const MapContainer = dynamic(() => import("react-leaflet").then(m => m.MapContainer), {
  ssr: false,
});
const TileLayer = dynamic(() => import("react-leaflet").then(m => m.TileLayer), {
  ssr: false,
});
const Marker = dynamic(() => import("react-leaflet").then(m => m.Marker), {
  ssr: false,
});
const Popup = dynamic(() => import("react-leaflet").then(m => m.Popup), {
  ssr: false,
});

// Маркеры должны быть в public
const markerIcon = "/marker-icon-blue.png";
const markerShadow = "/marker-shadow.png";

let customIcon = null;

// Создаём icon только на клиенте (иначе window undefined)
if (typeof window !== "undefined") {
  const L = require("leaflet");
  customIcon = new L.Icon({
    iconUrl: markerIcon,
    shadowUrl: markerShadow,
    iconSize: [25, 41],
    iconAnchor: [12, 41],
  });
}

export default function Map() {
  const position = [52.2047, 21.3435];

  return (
    <div className={styles["map-container"]}>
      <MapContainer
        center={position}
        zoom={13}
    
        className={styles["leaflet-container"]}
      >
        <TileLayer url="https://{s}.tile.openstreetmap.org/{z}/{x}/{y}.png" />

        {customIcon && (
          <Marker position={position} icon={customIcon}>
            <Popup>Polskamp</Popup>
          </Marker>
        )}
      </MapContainer>

      <p className={styles["company-address"]}>
        📍Bosmańska 23, 05-462 Duchnów, Polska
      </p>
    </div>
  );
}
