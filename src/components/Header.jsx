// src/components/Header.jsx
import React from "react";
import { Link, useLocation } from "react-router-dom";

function Header() {
  const location = useLocation();
  const isCrew = location.pathname.startsWith("/crew");
  const isRoute = location.pathname.startsWith("/route");

  let rightText = "";
  if (isCrew) rightText = "Welcome, Crew User";
  else if (isRoute) rightText = "Welcome, Route Manager";

  return (
    <header className="header header--top">
      <div className="header-left">
        <div className="logo-box">
          <span className="logo-icon">🚌</span>
          <div className="logo-text">
            <span className="logo-title">Delhi Transport Corporation</span>
            <span className="logo-subtitle">
              Bus Scheduling &amp; Route Management System
            </span>
          </div>
        </div>
      </div>

      <nav className="nav-links nav-links--main">
        <Link
          to="/"
          className={
            location.pathname === "/" ? "nav-link nav-link--active" : "nav-link"
          }
        >
          Home
        </Link>
        <Link
          to="/about"
          className={
            location.pathname.startsWith("/about")
              ? "nav-link nav-link--active"
              : "nav-link"
          }
        >
          About
        </Link>
        <Link
          to="/reports"
          className={
            location.pathname.startsWith("/reports")
              ? "nav-link nav-link--active"
              : "nav-link"
          }
        >
          Help
        </Link>
        <Link
          to="/breakdown"
          className={
            location.pathname.startsWith("/breakdown")
              ? "nav-link nav-link--active"
              : "nav-link"
          }
        >
          Contact
        </Link>
      </nav>

      <div className="header-right">
        {rightText && (
          <span className="welcome-text">
            {rightText} <span className="welcome-dot">•</span>
          </span>
        )}
        {(isCrew || isRoute) && (
          <button className="btn-logout">Logout</button>
        )}
      </div>
    </header>
  );
}

export default Header;
