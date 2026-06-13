import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";

function RouteLogin() {
  const navigate = useNavigate();
  const { loginAsRouteManager } = useAuth();
  const { showToast } = useToast();

  const handleSubmit = e => {
    e.preventDefault();
    loginAsRouteManager();
    showToast("Logged in as route manager", "success");
    navigate("/route/management");
  };

  return (
    <div className="page center-page">
      <div className="auth-card">
        <div className="hero-icon">📍</div>
        <h1>Route Management Access</h1>
        <p>Login to access route planning and GIS interface</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Manager Username
            <input defaultValue="" />
          </label>
          <label>
            Password
            <input type="password" defaultValue="" />
          </label>
          <button className="btn-primary" style={{ width: "100%", marginTop: 8 }}>
            Access Route Management
          </button>
        </form>

        
      </div>
    </div>
  );
}
export default RouteLogin;
