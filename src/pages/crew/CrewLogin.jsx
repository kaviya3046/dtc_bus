import React from "react";
import { useNavigate } from "react-router-dom";
import { useAuth } from "../../context/AuthContext.jsx";
import { useToast } from "../../context/ToastContext.jsx";

function CrewLogin() {
  const navigate = useNavigate();
  const { loginAsCrew } = useAuth();
  const { showToast } = useToast();

  const handleSubmit = e => {
    e.preventDefault();
    loginAsCrew();
    showToast("Logged in as crew", "success");
    navigate("/crew/dashboard");
  };

  return (
    <div className="page center-page">
      <div className="auth-card">
        <div className="hero-icon">👥</div>
        <h1>Crew Assignment Access</h1>
        <p>Login to access crew management dashboard</p>

        <form onSubmit={handleSubmit} className="auth-form">
          <label>
            Username
            <input defaultValue="" />
          </label>
          <label>
            Password
            <input type="password" defaultValue="" />
          </label>
          <button className="btn-primary" style={{ width: "100%", marginTop: 8 }}>
            Sign In
          </button>
        </form>
      </div>
    </div>
  );
}

export default CrewLogin;
