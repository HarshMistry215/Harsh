import React from "react";
import { Link } from "react-router-dom";

function About() {
  return (
    <section className="about-page">

      <h1>About TravelGo</h1>

      <p className="subtitle">
        Explore the world with confidence and comfort.
      </p>

      <div className="about-container">

        <img src="/mountain.png" alt="Travel Destination" />

        <div className="about-content">

          <h2>Who We Are?</h2>

          <p>
            TravelGo is a travel website that helps people
            discover beautiful destinations and plan their
            dream holidays.
          </p>

          <p>
            Our mission is to make travelling easy,
            affordable and memorable for everyone.
          </p>

          <Link to="/contact" className="explore-btn">
            Contact Us
          </Link>

        </div>

      </div>

      <div className="about-cards">

        <div className="card">
          <h1>🌍</h1>
          <h2>Best Destinations</h2>
          <p>Explore beautiful places around the world.</p>
        </div>

        <div className="card">
          <h1>💰</h1>
          <h2>Affordable Packages</h2>
          <p>Enjoy travelling within your budget.</p>
        </div>

        <div className="card">
          <h1>🎧</h1>
          <h2>Customer Support</h2>
          <p>We are here to help you plan your journey.</p>
        </div>

      </div>

    </section>
  );
}

export default About;