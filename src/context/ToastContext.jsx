import React, { createContext, useContext, useState, useCallback } from "react";
import Toast from "../components/Toast.jsx";

const ToastContext = createContext(null);

export function ToastProvider({ children }) {
  const [toast, setToast] = useState({ message: "", type: "info" });

  const showToast = useCallback((message, type = "info", duration = 2500) => {
    setToast({ message, type });
    if (duration) {
      setTimeout(() => setToast({ message: "", type: "info" }), duration);
    }
  }, []);

  return (
    <ToastContext.Provider value={{ showToast }}>
      {children}
      <Toast message={toast.message} type={toast.type} />
    </ToastContext.Provider>
  );
}

export function useToast() {
  return useContext(ToastContext);
}
