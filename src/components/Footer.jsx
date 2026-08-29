import { Link } from "react-router-dom";
import "./Footer.css";

const Footer = () => {
  return (
    <footer className="footer">

      <div className="footer-main container">

        {/* Brand */}
        <div className="footer-brand">

          <Link to="/" className="footer-logo">
            GOA<span>ÉRA</span>
          </Link>

          <p>
            Your gateway to sun-kissed beaches, unforgettable
            experiences and the real spirit of Goa.
          </p>

          <div className="socials">

            <a href="#" aria-label="Instagram">
              <i className="fa-brands fa-instagram"></i>
            </a>

            <a href="#" aria-label="Facebook">
              <i className="fa-brands fa-facebook"></i>
            </a>

            <a href="#" aria-label="Twitter">
              <i className="fa-brands fa-x-twitter"></i>
            </a>

            <a href="#" aria-label="YouTube">
              <i className="fa-brands fa-youtube"></i>
            </a>

          </div>

        </div>


        {/* Explore */}
        <div className="footer-column">

          <h4>Explore</h4>

          <Link to="/destinations">
            Destinations
          </Link>

          <Link to="/beaches">
            Beaches
          </Link>

          <Link to="/experiences">
            Experiences
          </Link>

          <Link to="/packages">
            Packages
          </Link>

        </div>


        {/* Discover */}
        <div className="footer-column">

          <h4>Discover</h4>

          <Link to="/hotels">
            Hotels
          </Link>

          <Link to="/gallery">
            Gallery
          </Link>

          <Link to="/travel-guide">
            Travel Guide
          </Link>

          <Link to="/about">
            About Goa
          </Link>

        </div>


        {/* Plan */}
        <div className="footer-column">

          <h4>Plan</h4>

          <p>
            Ready for your Goa escape?
          </p>

          <Link
            to="/contact"
            className="footer-link"
          >
            Plan My Trip
            <i className="fa-solid fa-arrow-up-right-from-square"></i>
          </Link>

        </div>

      </div>


      {/* Bottom */}

      <div className="footer-bottom">

        <div className="container">

          <p>
            © 2026 GOAÉRA. All rights reserved.
          </p>

          <p>
            Made for Goa lovers 🌴
          </p>

        </div>

      </div>

    </footer>
  );
};

export default Footer;