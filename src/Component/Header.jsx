import React from "react";
import { Link } from "react-router-dom";

function Header() {
  return (
    <header className="header">

      <h1 className="logo">✈ TravelGo</h1>

      <nav className="navigation">

        <Link to="/">Home</Link>

        <Link to="/about">About</Link>

        <Link to="/contact">Contact</Link>

      </nav>

      <Link to="/about" className="explore-btn">
        Explore Now
      </Link>

    </header>
  );
}

export default Header;