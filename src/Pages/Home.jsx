import React from "react";
import { Link } from "react-router-dom";

function Home() {
  return (
    <>
      {/* Hero Section */}

      <section
        className="hero"
        style={{
          backgroundImage:
            'linear-gradient(rgba(0,0,0,0.45), rgba(0,0,0,0.45)), url("/mountain.png")'
        }}
      >
        <div className="hero-content">
          <h1>
            Explore The World
            <br />
            <span>With TravelGo</span>
          </h1>

          <p>
            Discover beautiful places and make unforgettable memories.
          </p>

          <Link to="/about" className="explore-btn">
            Discover More →
          </Link>
        </div>
      </section>

      {/* Popular Destinations */}

      <section className="destinations">

        <h2 className="section-title">
          Popular Destinations
        </h2>

        <p className="section-subtitle">
          Discover beautiful places in India.
        </p>

        <div className="destination-container">

          {/* Goa */}

          <div className="destination-card">

            <img src="/goa.png" alt="Goa Beach" />

            <div className="destination-content">
              <h2>Goa</h2>
              <p>Enjoy beautiful beaches, sunsets and nightlife.</p>
              <h3>Starting from ₹4,999</h3>

              <Link to="/contact" className="explore-btn">
                Book Now
              </Link>
            </div>

          </div>

          {/* Manali */}

          <div className="destination-card">

            <img src="/manali.png" alt="Manali Mountains" />

            <div className="destination-content">
              <h2>Manali</h2>
              <p>Explore snowy mountains and beautiful valleys.</p>
              <h3>Starting from ₹7,999</h3>

              <Link to="/contact" className="explore-btn">
                Book Now
              </Link>
            </div>

          </div>

          {/* Kerala */}

          <div className="destination-card">

            <img src="/kerala.png" alt="Kerala Backwaters" />

            <div className="destination-content">
              <h2>Kerala</h2>
              <p>Experience peaceful backwaters and natural beauty.</p>
              <h3>Starting from ₹6,999</h3>

              <Link to="/contact" className="explore-btn">
                Book Now
              </Link>
            </div>

          </div>

        </div>
      </section>

      {/* Travel Services */}

      <section className="travel-services">

        <h2 className="section-title">
          Our Travel Services
        </h2>

        <p className="section-subtitle">
          Everything you need for a perfect journey.
        </p>

        <div className="services-container">

          <div className="service-card">
            <h1>✈️</h1>
            <h2>Flight Booking</h2>
            <p>Find flights at affordable prices.</p>
          </div>

          <div className="service-card">
            <h1>🏨</h1>
            <h2>Hotel Booking</h2>
            <p>Stay in beautiful and comfortable hotels.</p>
          </div>

          <div className="service-card">
            <h1>🗺️</h1>
            <h2>Tour Packages</h2>
            <p>Explore exciting travel destinations.</p>
          </div>

          <div className="service-card">
            <h1>🚕</h1>
            <h2>Car Rental</h2>
            <p>Enjoy comfortable transportation.</p>
          </div>

        </div>
      </section>

      {/* Why Choose Us */}

      <section className="why-choose">

        <img src="/mountain.png" alt="Travel Experience" />

        <div className="why-content">

          <h2>Why Choose TravelGo?</h2>

          <p>
            We believe travelling is not just about visiting
            places, but creating beautiful memories.
          </p>

          <div className="feature">
            ✅ Affordable Travel Packages
          </div>

          <div className="feature">
            ✅ Experienced Travel Guides
          </div>

          <div className="feature">
            ✅ Safe and Comfortable Journey
          </div>

          <div className="feature">
            ✅ 24/7 Customer Support
          </div>

          <Link to="/about" className="explore-btn">
            Learn More →
          </Link>

        </div>
      </section>

      {/* Travel Statistics - Demo Data */}

      <section className="travel-stats">

        <div className="stat-box">
          <h1>500+</h1>
          <p>Happy Travelers</p>
        </div>

        <div className="stat-box">
          <h1>50+</h1>
          <p>Destinations</p>
        </div>

        <div className="stat-box">
          <h1>100+</h1>
          <p>Tour Packages</p>
        </div>

        <div className="stat-box">
          <h1>24/7</h1>
          <p>Customer Support</p>
        </div>

      </section>

      {/* Customer Reviews - Demo Data */}

      <section className="reviews">

        <h2 className="section-title">
          What Our Travelers Say
        </h2>

        <p className="section-subtitle">
          Sample traveler experiences
        </p>

        <div className="reviews-container">

          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>Amazing experience and excellent service.</p>
            <h3>Rahul Patel</h3>
            <span>Goa Trip</span>
          </div>

          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>Beautiful destinations and comfortable hotels.</p>
            <h3>Priya Shah</h3>
            <span>Manali Trip</span>
          </div>

          <div className="review-card">
            <h3>⭐⭐⭐⭐⭐</h3>
            <p>Affordable packages and friendly support.</p>
            <h3>Amit Sharma</h3>
            <span>Kerala Trip</span>
          </div>

        </div>
      </section>

      {/* Plan Your Trip */}

      <section className="plan-trip">

        <h1>Ready For Your Next Adventure?</h1>

        <p>Let TravelGo help you plan your perfect holiday.</p>

        <Link to="/contact" className="trip-btn">
          Plan Your Trip →
        </Link>

      </section>
    </>
  );
}

export default Home;