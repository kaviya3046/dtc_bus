import React, { createContext, useContext, useState } from "react";

const AuthContext = createContext(null);

export function AuthProvider({ children }) {
  const [role, setRole] = useState(null); // "crew" | "route"

  const loginAsCrew = () => setRole("crew");
  const loginAsRouteManager = () => setRole("route");
  const logout = () => setRole(null);

  const value = { role, loginAsCrew, loginAsRouteManager, logout };
  return <AuthContext.Provider value={value}>{children}</AuthContext.Provider>;
}

export function useAuth() {
  return useContext(AuthContext);
}
