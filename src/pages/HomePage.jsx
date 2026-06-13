// src/pages/HomePage.jsx
import React, { useState } from "react";
import { Link, useNavigate } from "react-router-dom";

function HomePage() {
  const navigate = useNavigate();

  const [selectedDepot, setSelectedDepot] = useState("Choose Depot");
  const [selectedOperation, setSelectedOperation] = useState("Choose Operation");

  const handleSearch = () => {
    if (
      selectedDepot === "Choose Depot" ||
      selectedOperation === "Choose Operation"
    ) {
      alert("Please select both depot and operation");
      return;
    }

    let targetPath = "/";

    if (selectedOperation === "Crew Assignment") {
      targetPath = "/crew/dashboard";
    } else if (selectedOperation === "Route Management") {
      targetPath = "/route/dashboard";
    } else if (selectedOperation === "Breakdown Reporting") {
      targetPath = "/breakdown";
    } else if (selectedOperation === "Reports & Analytics") {
      targetPath = "/reports";
    }

    navigate(
      `${targetPath}?depot=${encodeURIComponent(
        selectedDepot
      )}&operation=${encodeURIComponent(selectedOperation)}`
    );
  };

  return (
    <div className="page">
      {/* 1) Pure image banner – no text on top */}
      <section className="hero hero--banner" />

      {/* 2) Title block below banner */}
      <section className="hero-title-block">
        <h1>Automated Bus Scheduling &amp; Route Management</h1>
        <p>
          Streamline DTC operations with intelligent scheduling, route optimization, and
          comprehensive management tools.
        </p>
      </section>

      {/* Operation Search Panel */}
      <section className="card hero-search-card">
        <h2 className="hero-search-title">Operation Search Panel</h2>

        <div className="search-grid search-grid--enhanced">
          <div className="field">
            <label>Select Bus Depot</label>
            <select
              value={selectedDepot}
              onChange={(e) => setSelectedDepot(e.target.value)}
            >
              <option>Choose Depot</option>
              <option>Central Delhi Depot</option>
              <option>North Delhi Depot</option>
              <option>South Delhi Depot</option>
              <option>East Delhi Depot</option>
              <option>West Delhi Depot</option>
              <option>Dwaraka Depot</option>
              <option>Rohini Depot</option>
            </select>
          </div>

          <div className="field">
            <label>Select Operation Type</label>
            <select
              value={selectedOperation}
              onChange={(e) => setSelectedOperation(e.target.value)}
            >
              <option>Choose Operation</option>
              <option>Crew Assignment</option>
              <option>Route Management</option>
              <option>Breakdown Reporting</option>
              <option>Reports &amp; Analytics</option>
            </select>
          </div>

          <div className="field field-button">
            <button className="btn-primary" onClick={handleSearch}>
              Search
            </button>
          </div>
        </div>
      </section>

      {/* Modules – unchanged */}
      <section className="modules-section">
        <div className="modules-grid">
          {/* Crew Assignment */}
          <Link to="/crew/login" className="card module-card">
            <div className="module-icon module-icon--crew">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="module-icon-svg"
              >
                <path
                  d="M7 11a3 3 0 1 1 0-6 3 3 0 0 1 0 6Zm10 0a3 3 0 1 1 0-6 3 3 0 0 1 0 6ZM3 19a4 4 0 0 1 4-4h2a4 4 0 0 1 4 4v1H3v-1Zm10 0a4 4 0 0 1 4-4h0a4 4 0 0 1 4 4v1h-8v-1Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <h3 className="module-title">Crew Assignment</h3>
            <p className="module-text">
              Manage driver and conductor duties with automated assignment and conflict
              checks.
            </p>
            <div className="module-link">
              <span>Access Module</span>
              <span className="module-link-arrow">›</span>
            </div>
          </Link>

          {/* Route Management */}
          <Link to="/route/login" className="card module-card">
            <div className="module-icon module-icon--route">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="module-icon-svg"
              >
                <path
                  d="M12 3a6 6 0 0 0-6 6c0 4.09 4.17 8.39 5.57 9.71a1 1 0 0 0 1.38 0C13.83 17.39 18 13.09 18 9a6 6 0 0 0-6-6Zm0 8a2.5 2.5 0 1 1 0-5 2.5 2.5 0 0 1 0 5Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <h3 className="module-title">Route Management</h3>
            <p className="module-text">
              Plan, optimize, and visualize routes with GIS-based tools and overlap
              detection.
            </p>
            <div className="module-link">
              <span>Access Module</span>
              <span className="module-link-arrow">›</span>
            </div>
          </Link>

          {/* Reports */}
          <Link to="/reports" className="card module-card">
            <div className="module-icon module-icon--reports">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="module-icon-svg"
              >
                <path
                  d="M5 20a1 1 0 0 1-1-1v-7a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v7a1 1 0 0 1-1 1H5Zm6 0a1 1 0 0 1-1-1V5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v14a1 1 0 0 1-1 1h-2Zm6 0a1 1 0 0 1-1-1v-5a1 1 0 0 1 1-1h2a1 1 0 0 1 1 1v5a1 1 0 0 1-1 1h-2Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <h3 className="module-title">Reports &amp; Analytics</h3>
            <p className="module-text">
              View operational KPIs, crew duty summaries, and export detailed reports.
            </p>
            <div className="module-link">
              <span>Access Module</span>
              <span className="module-link-arrow">›</span>
            </div>
          </Link>

          {/* Breakdown */}
          <Link to="/breakdown" className="card module-card">
            <div className="module-icon module-icon--breakdown">
              <svg
                viewBox="0 0 24 24"
                aria-hidden="true"
                className="module-icon-svg"
              >
                <path
                  d="M11.17 4.22c.46-.86 1.7-.86 2.16 0l7.1 13.22A1.2 1.2 0 0 1 19.35 19H4.65a1.2 1.2 0 0 1-1.08-1.56l7.6-13.22Zm.83 4.78a1 1 0 0 0-1 1v4a1 1 0 1 0 2 0v-4a1 1 0 0 0-1-1Zm0 8a1.25 1.25 0 1 0 0 2.5A1.25 1.25 0 0 0 12 17Z"
                  fill="currentColor"
                />
              </svg>
            </div>
            <h3 className="module-title">Breakdown Reporting</h3>
            <p className="module-text">
              Report incidents with GPS location and notify control room instantly.
            </p>
            <div className="module-link">
              <span>Access Module</span>
              <span className="module-link-arrow">›</span>
            </div>
          </Link>
        </div>
      </section>
    </div>
  );
}

export default HomePage;
