import React, { useState } from "react";
import "./Navbar.css";
import logo from "../../assets/logo.jpg";
import AnchorLink from "react-anchor-link-smooth-scroll";

const Navbar = () => {
  const [menu, setMenu] = useState("home");
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const handleNavClick = (navItem) => {
    setMenu(navItem);
    setMobileMenuOpen(false); // Close mobile menu on click
  };

  return (
    <nav className="navbar">
      <img src={logo} alt="Logo" className="navbar-logo" />
      {/* Hamburger Icon */}
      <div
        className="menu-toggle"
        onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
      >
        {mobileMenuOpen ? "✕" : "☰"}
      </div>

      <ul className={`nav-links ${mobileMenuOpen ? "active" : ""}`}>
        <li className={menu === "home" ? "active" : ""}>
          <AnchorLink href="#home" onClick={() => handleNavClick("home")}>
            Home
          </AnchorLink>
        </li>
        <li className={menu === "about" ? "active" : ""}>
          <AnchorLink
            offset={80}
            href="#about"
            onClick={() => handleNavClick("about")}
          >
            About Me
          </AnchorLink>
        </li>
        <li className={menu === "service" ? "active" : ""}>
          <AnchorLink
            offset={80}
            href="#service"
            onClick={() => handleNavClick("service")}
          >
            Services
          </AnchorLink>
        </li>
        <li className={menu === "portfolio" ? "active" : ""}>
          <AnchorLink
            offset={80}
            href="#work"
            onClick={() => handleNavClick("portfolio")}
          >
            Mywork
          </AnchorLink>
        </li>
        <li className={menu === "contact" ? "active" : ""}>
          <AnchorLink
            offset={80}
            href="#contact"
            onClick={() => handleNavClick("contact")}
          >
            Contact
          </AnchorLink>
        </li>

        {/* Mobile-only CTA */}
        <li className="nav-connect-mobile">
          <AnchorLink
            offset={80}
            href="#contact"
            onClick={() => setMobileMenuOpen(false)}
          >
            Connect with me
          </AnchorLink>
        </li>
      </ul>

      {/* Desktop-only CTA */}
      
      <div className="nav-connect">
        <AnchorLink offset={80} href="#contact">
          Connect with me
        </AnchorLink>
      </div>
    </nav>
  );
};

export default Navbar;
