import { useState } from "react";
import { NavLink, Link } from "react-router-dom";
import {
  Menu,
  X,
  ChevronDown,
  Palmtree,
  ArrowUpRight,
} from "lucide-react";

import "./Navbar.css";

const Navbar = () => {
  const [open, setOpen] = useState(false);
  const [moreOpen, setMoreOpen] = useState(false);

  const closeMenu = () => {
    setOpen(false);
    setMoreOpen(false);
  };

  const navClass = ({ isActive }) =>
    isActive ? "nav-link active" : "nav-link";

  return (
    <header className="navbar">
      <div className="nav-container">

        <Link to="/" className="logo" onClick={closeMenu}>
          <span className="logo-icon">
            <Palmtree size={20} />
          </span>

          <span>
            GOA<span>ÉRA</span>
          </span>
        </Link>

        <nav className={open ? "nav-menu open" : "nav-menu"}>

          <NavLink to="/" className={navClass} onClick={closeMenu}>
            Home
          </NavLink>

          <NavLink to="/about" className={navClass} onClick={closeMenu}>
            About
          </NavLink>

          <NavLink
            to="/destinations"
            className={navClass}
            onClick={closeMenu}
          >
            Destinations
          </NavLink>

          <NavLink
            to="/beaches"
            className={navClass}
            onClick={closeMenu}
          >
            Beaches
          </NavLink>

          <NavLink
            to="/experiences"
            className={navClass}
            onClick={closeMenu}
          >
            Experiences
          </NavLink>

          <div className="more-wrapper">
            <button
              className="more-btn"
              onClick={() => setMoreOpen(!moreOpen)}
            >
              More
              <ChevronDown size={15} />
            </button>

            {moreOpen && (
              <div className="dropdown">

                <NavLink to="/packages" onClick={closeMenu}>
                  Packages
                </NavLink>

                <NavLink to="/hotels" onClick={closeMenu}>
                  Hotels & Stays
                </NavLink>

                <NavLink to="/gallery" onClick={closeMenu}>
                  Gallery
                </NavLink>

                <NavLink to="/travel-guide" onClick={closeMenu}>
                  Travel Guide
                </NavLink>

              </div>
            )}
          </div>

          <Link
            to="/contact"
            className="nav-cta"
            onClick={closeMenu}
          >
            Plan My Trip
            <ArrowUpRight size={16} />
          </Link>

        </nav>

        <button
          className="menu-toggle"
          onClick={() => setOpen(!open)}
          aria-label="Toggle menu"
        >
          {open ? <X /> : <Menu />}
        </button>

      </div>
    </header>
  );
};

export default Navbar;