import React from "react";

function Footer() {
  return (
    <footer className="footer">
      <div className="footer-inner">
        <div className="footer-col">
          <div className="logo-box">
            <span className="logo-icon">🚌</span>
            <div className="logo-text">
              <span className="logo-title">Delhi Transport Corporation</span>
              <span className="logo-subtitle">Connecting Delhi, Serving Citizens</span>
            </div>
          </div>
          <p className="footer-text">
            Delhi Transport Corporation is committed to providing safe, reliable, and efficient
            public transportation services to the citizens of Delhi. Our automated scheduling and
            route management system ensures optimal service delivery.
          </p>
        </div>

        <div className="footer-col">
          <h4>Quick Links</h4>
          <a href="#">About DTC</a>
          <a href="#">Terms of Service</a>
          <a href="#">Privacy Policy</a>
          <a href="#">Report Issues</a>
        </div>

        <div className="footer-col">
          <h4>Contact Us</h4>
          <p>I.P. Estate, New Delhi - 110002</p>
          <p>+91-11-23370068</p>
          <p>info@dtc.delhi.gov.in</p>
        </div>
      </div>

      <div className="footer-bottom">
        © 2025 Delhi Transport Corporation. All rights reserved. | Government of NCT of Delhi
      </div>
    </footer>
  );
}

export default Footer;
