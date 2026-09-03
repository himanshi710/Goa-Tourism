import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
  Sparkles,
} from "lucide-react";

import "./Contact.css";

const Contact = () => {
  return (
    <div className="contact-page">

      {/* ================= HERO ================= */}
      <section className="inner-hero contact-hero">

        <div className="inner-hero-overlay"></div>

        <div className="contact-hero-shape shape-one"></div>
        <div className="contact-hero-shape shape-two"></div>

        <div className="container inner-hero-content contact-hero-content">

          <div className="contact-hero-tag">
            <span></span>
            LET'S PLAN
            <span></span>
          </div>

          <h1>
            Plan My <em>Trip</em>
          </h1>

          <p>
            Tell us what your perfect Goa escape looks like.
          </p>

          <div className="hero-scroll">
            <span></span>
            START PLANNING
          </div>

        </div>
      </section>


      {/* ================= CONTACT ================= */}
      <section className="section contact-section">

        <div className="container contact-grid">

          {/* LEFT */}
          <div className="contact-info">

            <div className="contact-intro">

              <div className="contact-mini-label">
                <Sparkles size={14} />
                GET IN TOUCH
              </div>

              <h2>
                Let's create your
                <span> Goa story.</span>
              </h2>

              <p>
                Have questions or want a customized itinerary?
                Tell us what you're looking for and we'll help
                turn your Goa plans into an unforgettable escape.
              </p>

            </div>


            {/* CONTACT CARDS */}
            <div className="contact-details">

              <div className="contact-detail-card">

                <span className="contact-icon">
                  <Phone />
                </span>

                <div>
                  <small>CALL US</small>
                  <strong>+91 98765 43210</strong>
                </div>

                <ArrowRight className="detail-arrow" size={17} />

              </div>


              <div className="contact-detail-card">

                <span className="contact-icon">
                  <Mail />
                </span>

                <div>
                  <small>EMAIL US</small>
                  <strong>hello@goaera.com</strong>
                </div>

                <ArrowRight className="detail-arrow" size={17} />

              </div>


              <div className="contact-detail-card">

                <span className="contact-icon">
                  <MapPin />
                </span>

                <div>
                  <small>OUR OFFICE</small>
                  <strong>Panaji, Goa, India</strong>
                </div>

                <ArrowRight className="detail-arrow" size={17} />

              </div>


              <div className="contact-detail-card">

                <span className="contact-icon">
                  <Clock />
                </span>

                <div>
                  <small>AVAILABLE</small>
                  <strong>Mon – Sat, 9 AM – 7 PM</strong>
                </div>

                <ArrowRight className="detail-arrow" size={17} />

              </div>

            </div>

          </div>


          {/* RIGHT FORM */}
          <div className="contact-form-wrap">

            <div className="form-top">

              <div>
                <span>YOUR JOURNEY</span>
                <h3>Start here.</h3>
              </div>

              <div className="form-number">
                01
              </div>

            </div>


            <form className="contact-form">

              <div className="form-row">

                <div className="input-group">
                  <label>Full Name</label>

                  <input
                    type="text"
                    placeholder="Your name"
                  />
                </div>

                <div className="input-group">
                  <label>Phone Number</label>

                  <input
                    type="tel"
                    placeholder="+91"
                  />
                </div>

              </div>


              <div className="form-row">

                <div className="input-group">
                  <label>Email</label>

                  <input
                    type="email"
                    placeholder="you@example.com"
                  />
                </div>

                <div className="input-group">
                  <label>Travel Date</label>

                  <input type="date" />
                </div>

              </div>


              <div className="input-group">
                <label>Travel Type</label>

                <select defaultValue="">
                  <option value="" disabled>
                    Select your trip type
                  </option>

                  <option>Family Holiday</option>
                  <option>Couple / Honeymoon</option>
                  <option>Friends Trip</option>
                  <option>Solo Trip</option>
                  <option>Luxury Holiday</option>
                </select>
              </div>


              <div className="input-group">
                <label>Tell us about your trip</label>

                <textarea
                  rows="5"
                  placeholder="Number of travellers, preferred places, budget..."
                ></textarea>
              </div>


              <button
                type="submit"
                className="contact-submit"
              >
                <span>Send Enquiry</span>

                <span className="submit-icon">
                  <ArrowRight size={18} />
                </span>
              </button>

              <p className="form-note">
                We'll get back to you with a personalized Goa plan.
              </p>

            </form>

          </div>

        </div>

      </section>

    </div>
  );
};

export default Contact;