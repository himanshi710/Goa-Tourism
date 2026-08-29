import {
  Phone,
  Mail,
  MapPin,
  Clock,
  ArrowRight,
} from "lucide-react";
import "./Contact.css";

const Contact = () => {
  return (
    <div>

      <section className="inner-hero contact-hero">
        <div className="inner-hero-overlay"></div>

        <div className="container inner-hero-content">
          <span>LET'S PLAN</span>
          <h1>Plan My Trip</h1>
          <p>
            Tell us what your perfect Goa escape looks like.
          </p>
        </div>
      </section>

      <section className="section contact-section">

        <div className="container contact-grid">

          <div className="contact-info">

            <div className="section-title">
              <span>Get In Touch</span>
              <h2>Let's create your Goa story.</h2>
              <p>
                Have questions or want a customized itinerary?
                Send us your details and we'll help you plan it.
              </p>
            </div>

            <div className="contact-details">

              <div>
                <span><Phone /></span>
                <div>
                  <small>Call us</small>
                  <strong>+91 98765 43210</strong>
                </div>
              </div>

              <div>
                <span><Mail /></span>
                <div>
                  <small>Email us</small>
                  <strong>hello@goaera.com</strong>
                </div>
              </div>

              <div>
                <span><MapPin /></span>
                <div>
                  <small>Our office</small>
                  <strong>Panaji, Goa, India</strong>
                </div>
              </div>

              <div>
                <span><Clock /></span>
                <div>
                  <small>Available</small>
                  <strong>Mon – Sat, 9 AM – 7 PM</strong>
                </div>
              </div>

            </div>

          </div>

          <form className="contact-form">

            <div className="form-row">

              <div>
                <label>Full Name</label>
                <input
                  type="text"
                  placeholder="Your name"
                />
              </div>

              <div>
                <label>Phone Number</label>
                <input
                  type="tel"
                  placeholder="+91"
                />
              </div>

            </div>

            <div className="form-row">

              <div>
                <label>Email</label>
                <input
                  type="email"
                  placeholder="you@example.com"
                />
              </div>

              <div>
                <label>Travel Date</label>
                <input type="date" />
              </div>

            </div>

            <div>
              <label>Travel Type</label>

              <select>
                <option>Select your trip type</option>
                <option>Family Holiday</option>
                <option>Couple / Honeymoon</option>
                <option>Friends Trip</option>
                <option>Solo Trip</option>
                <option>Luxury Holiday</option>
              </select>
            </div>

            <div>
              <label>Tell us about your trip</label>

              <textarea
                rows="5"
                placeholder="Number of travellers, preferred places, budget..."
              ></textarea>
            </div>

            <button type="submit" className="contact-submit">
              Send Enquiry
              <ArrowRight size={18} />
            </button>

          </form>

        </div>

      </section>

    </div>
  );
};

export default Contact;