import React from "react";

function AboutUs() {
  return (
    <div className="page about-page">
      {/* Hero */}
      <section className="hero about-hero">
        <div className="about-hero-icon">
          🚌
        </div>
        <h1>Delhi Transport Corporation</h1>
        <p>Revolutionizing Public Transportation in Delhi</p>
      </section>

      {/* Content */}
      <section className="page narrow about-content">
        {/* Mission */}
        <h2 className="about-section-title">Our Mission</h2>
        <p className="about-mission-text">
          Delhi Transport Corporation (DTC) is committed to providing safe, reliable, and
          efficient public transportation services to the citizens of Delhi. Through our automated
          scheduling and route management system, we ensure optimal service delivery while
          maintaining the highest standards of operational excellence.
        </p>

        {/* Mission feature cards */}
        <div className="about-features-grid">
          <div className="card about-feature-card">
            <div className="about-feature-icon about-feature-icon--crew">👥</div>
            <h3>Automated Crew Management</h3>
            <p>
              Intelligent crew assignment with conflict detection, rest management, and automated
              scheduling to ensure optimal staffing.
            </p>
          </div>

          <div className="card about-feature-card">
            <div className="about-feature-icon about-feature-icon--route">🗺️</div>
            <h3>GIS Route Planning</h3>
            <p>
              Advanced Geographic Information System for route optimization, overlap detection,
              and traffic zone analysis.
            </p>
          </div>

          <div className="card about-feature-card">
            <div className="about-feature-icon about-feature-icon--analytics">📊</div>
            <h3>Analytics &amp; Reporting</h3>
            <p>
              Real-time reporting dashboards with performance metrics and export capabilities for
              data-driven decision making.
            </p>
          </div>
        </div>

        {/* Impact */}
        <h2 className="about-section-title" style={{ marginTop: 40 }}>Our Impact</h2>

        <div className="about-impact-grid">
          <div className="card about-impact-card">
            <div className="about-impact-value about-impact-value--blue">5,500+</div>
            <div className="about-impact-label">Active Buses</div>
          </div>

          <div className="card about-impact-card">
            <div className="about-impact-value about-impact-value--green">450+</div>
            <div className="about-impact-label">Routes</div>
          </div>

          <div className="card about-impact-card">
            <div className="about-impact-value about-impact-value--purple">12,000+</div>
            <div className="about-impact-label">Daily Crew</div>
          </div>

          <div className="card about-impact-card">
            <div className="about-impact-value about-impact-value--red">2.5M+</div>
            <div className="about-impact-label">Daily Passengers</div>
          </div>
        </div>
      </section>
    </div>
  );
}

export default AboutUs;
