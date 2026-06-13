// src/components/RouteMap.jsx
import React from "react";

const GOOGLE_MAPS_EMBED =
  "https://www.google.com/maps/embed?pb=!1m18!1m12!1m3!1d3503.005012624509!2d77.21672151508026!3d28.61430948242414!2m3!1f0!2f0!3f0!3m2!1i1024!2i768!4f13.1!3m3!1m2!1s0x390ce2f2464f26c7%3A0x93e3953c2e54ba2c!2sCentral%20Secretariat%20Metro%20Station!5e0!3m2!1sen!2sin!4v1702800000000!5m2!1sen!2sin";

const GOOGLE_MAPS_LINK =
  "https://www.google.com/maps/place/Central+Secretariat+Metro+Station/@28.614309,77.218910,15z";

function RouteMap() {
  return (
    <div
      style={{
        position: "relative",
        borderRadius: 18,
        overflow: "hidden",
        border: "1px solid #e5e7eb",
        height: 380
      }}
    >
      {/* iframe map */}
      <iframe
        title="Delhi Route Map"
        src={GOOGLE_MAPS_EMBED}
        style={{ border: 0, width: "100%", height: "100%" }}
        loading="lazy"
        allowFullScreen
        referrerPolicy="no-referrer-when-downgrade"
      ></iframe>

      {/* overlay button that opens Google Maps in new tab */}
      <a
        href={GOOGLE_MAPS_LINK}
        target="_blank"
        rel="noreferrer"
        style={{
          position: "absolute",
          right: 16,
          bottom: 16,
          background: "#ffffff",
          borderRadius: 999,
          border: "1px solid #d1d5db",
          padding: "6px 12px",
          fontSize: 12,
          display: "flex",
          alignItems: "center",
          gap: 6,
          boxShadow: "0 8px 20px rgba(15,23,42,0.18)"
        }}
      >
        <span
          style={{
            width: 16,
            height: 16,
            borderRadius: "50%",
            background: "#2563eb",
            display: "inline-block"
          }}
        ></span>
        <span>Open in Google Maps</span>
      </a>
    </div>
  );
}

export default RouteMap;
