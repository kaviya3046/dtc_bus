// src/App.jsx
import React from "react";
import { Routes, Route } from "react-router-dom";

import Header from "./components/Header.jsx";
import Footer from "./components/Footer.jsx";

import HomePage from "./pages/HomePage.jsx";
import AboutUs from "./pages/AboutUs.jsx";
import Reports from "./pages/Reports.jsx";
import BreakdownReporting from "./pages/BreakdownReporting.jsx";

import CrewLogin from "./pages/crew/CrewLogin.jsx";
import CrewDashboard from "./pages/crew/CrewDashboard.jsx";

import RouteLogin from "./pages/route/RouteLogin.jsx";
import RouteDashboard from "./pages/route/RouteDashboard.jsx";
import RouteManagement from "./pages/route/RouteManagement.jsx";

import { AuthProvider } from "./context/AuthContext.jsx";
import { ToastProvider } from "./context/ToastContext.jsx";

function App() {
  return (
    <AuthProvider>
      <ToastProvider>
        <div className="app-root">
          <Header />
          <main className="app-main">
            <Routes>
              <Route path="/" element={<HomePage />} />
              <Route path="/about" element={<AboutUs />} />
              <Route path="/reports" element={<Reports />} />
              <Route path="/breakdown" element={<BreakdownReporting />} />

              <Route path="/crew/login" element={<CrewLogin />} />
              <Route path="/crew/dashboard" element={<CrewDashboard />} />

              <Route path="/route/login" element={<RouteLogin />} />
              <Route path="/route/dashboard" element={<RouteDashboard />} />
              <Route path="/route/management" element={<RouteManagement />} />
            </Routes>
          </main>
          <Footer />
        </div>
      </ToastProvider>
    </AuthProvider>
  );
}

export default App;
