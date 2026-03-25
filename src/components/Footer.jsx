import React from "react";

const Footer = () => {
  return (
    <footer>
      <a className="footer-logo" href="#">ChayanAI <span>Labs</span></a>
      <div className="footer-links">
        <a href="#services">Services</a>
        <a href="#process">Process</a>
        <a href="#why">Why Us</a>
        <a href="mailto:hello@chayanailabs.com">Contact</a>
      </div>
      <span className="footer-copy">© 2026 ChayanAI Labs. All rights reserved.</span>
    </footer>
  );
};

export default Footer;