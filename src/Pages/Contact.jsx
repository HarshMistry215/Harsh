import React from "react";

function Contact() {

  function handleSubmit(e) {
    e.preventDefault();
    alert("Thank you! This is a demo contact form.");
  }

  return (
    <section className="contact-page">

      <h1>Contact Us</h1>

      <p className="subtitle">
        We would love to hear from you.
      </p>

      <div className="contact-container">

        <div className="contact-info">

          <h2>Get In Touch</h2>

          <p>📍 Gujarat, India</p>

          <p>📧 info@travelgo.example</p>

          <h3>Working Hours</h3>

          <p>Monday - Saturday</p>

          <p>9:00 AM - 6:00 PM</p>

        </div>

        <form className="contact-form" onSubmit={handleSubmit}>

          <h2>Send a Message</h2>

          <input
            type="text"
            placeholder="Enter Your Name"
            required
          />

          <input
            type="email"
            placeholder="Enter Your Email"
            required
          />

          <input
            type="tel"
            placeholder="Enter Phone Number"
            required
          />

          <textarea
            placeholder="Enter Your Message"
            rows="5"
            required
          />

          <button type="submit">
            Send Message
          </button>

        </form>

      </div>

    </section>
  );
}

export default Contact;