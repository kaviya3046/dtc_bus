import React from "react";

function Toast({ message, type = "info" }) {
  if (!message) return null;

  const background =
    type === "success" ? "#16a34a" : type === "error" ? "#dc2626" : "#2563eb";

  return (
    <div
      style={{
        position: "fixed",
        bottom: "24px",
        right: "24px",
        background,
        color: "#fff",
        padding: "10px 16px",
        borderRadius: "999px",
        fontSize: "13px",
        boxShadow: "0 10px 30px rgba(15,23,42,0.25)",
        zIndex: 40
      }}
    >
      {message}
    </div>
  );
}

export default Toast;
