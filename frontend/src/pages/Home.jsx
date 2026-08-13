import { Link } from "react-router-dom";
import "./Home.css";

function Home() {
  return (
    <div className="home">

      {/* Hero Section */}
      <section className="hero-section">

        <div className="hero-content">

          <span className="hero-badge">
            ✦ Trusted Healthcare • Easy Appointments
          </span>

          <h1>
            Your Health,
            <br />
            <span>Our Priority.</span>
          </h1>

          <p>
            Book appointments with trusted doctors and manage
            your healthcare journey easily with SmartCare.
          </p>

          <div className="hero-buttons">

            <Link to="/appointment" className="primary-button">
              Book an Appointment →
            </Link>

            <Link to="/doctors" className="secondary-button">
              Explore Doctors
            </Link>

          </div>

          <div className="hero-trust">
            <div>
              <strong>500+</strong>
              <span>Patients</span>
            </div>

            <div>
              <strong>50+</strong>
              <span>Doctors</span>
            </div>

            <div>
              <strong>24/7</strong>
              <span>Support</span>
            </div>
          </div>

        </div>

        <div className="hero-visual">

          <div className="medical-circle">
            <div className="medical-cross">✚</div>
          </div>

          <div className="floating-card doctor-float">
            <div className="float-icon">👨‍⚕️</div>
            <div>
              <strong>Expert Doctors</strong>
              <span>Available for you</span>
            </div>
          </div>

          <div className="floating-card appointment-float">
            <div className="float-check">✓</div>
            <div>
              <strong>Easy Booking</strong>
              <span>Quick & secure</span>
            </div>
          </div>

        </div>

      </section>


      {/* Why SmartCare */}
      <section className="features-section">

        <div className="section-heading">
          <span>WHY SMARTCARE</span>

          <h2>
            Healthcare made
            <br />
            <strong>simple for you.</strong>
          </h2>

          <p>
            Everything you need to manage your healthcare,
            all in one convenient place.
          </p>
        </div>


        <div className="feature-grid">

          <div className="feature-card">
            <div className="feature-icon">📅</div>
            <h3>Easy Appointment Booking</h3>
            <p>
              Find your preferred doctor and book an
              appointment in just a few clicks.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">👨‍⚕️</div>
            <h3>Trusted Doctors</h3>
            <p>
              Connect with experienced healthcare
              professionals across multiple specialties.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">🔒</div>
            <h3>Secure Patient Management</h3>
            <p>
              Keep patient information organized and
              securely managed.
            </p>
          </div>

          <div className="feature-card">
            <div className="feature-icon">⚡</div>
            <h3>Fast Healthcare Access</h3>
            <p>
              Quickly access doctors, appointments and
              patient information whenever you need it.
            </p>
          </div>

        </div>

      </section>


      {/* Statistics */}
      <section className="stats-section">

        <div className="stat-item">
          <strong>50+</strong>
          <span>Specialists</span>
        </div>

        <div className="stat-item">
          <strong>500+</strong>
          <span>Registered Patients</span>
        </div>

        <div className="stat-item">
          <strong>1,000+</strong>
          <span>Appointments</span>
        </div>

        <div className="stat-item">
          <strong>24/7</strong>
          <span>Healthcare Support</span>
        </div>

      </section>


      {/* Specialties */}
      <section className="specialties-section">

        <div className="section-heading center">

          <span>OUR SPECIALTIES</span>

          <h2>
            Care for every
            <br />
            <strong>health need.</strong>
          </h2>

        </div>


        <div className="specialty-grid">

          <div className="specialty-card">
            <span>❤️</span>
            <h3>Cardiology</h3>
            <p>Heart & cardiovascular care</p>
          </div>

          <div className="specialty-card">
            <span>🧠</span>
            <h3>Neurology</h3>
            <p>Brain & nervous system care</p>
          </div>

          <div className="specialty-card">
            <span>🦴</span>
            <h3>Orthopedics</h3>
            <p>Bones & joint care</p>
          </div>

          <div className="specialty-card">
            <span>🧒</span>
            <h3>Pediatrics</h3>
            <p>Healthcare for children</p>
          </div>

          <div className="specialty-card">
            <span>✨</span>
            <h3>Dermatology</h3>
            <p>Skin & hair care</p>
          </div>

          <div className="specialty-card">
            <span>🩺</span>
            <h3>General Medicine</h3>
            <p>Complete primary care</p>
          </div>

        </div>

      </section>


      {/* CTA */}
      <section className="cta-section">

        <div>

          <span>YOUR HEALTH MATTERS</span>

          <h2>
            Ready to take care
            <br />
            of your health?
          </h2>

          <p>
            Book your appointment with one of our
            trusted healthcare professionals today.
          </p>

          <Link to="/appointment" className="cta-button">
            Book Your Appointment →
          </Link>

        </div>

        <div className="cta-symbol">
          ✚
        </div>

      </section>

    </div>
  );
}

export default Home;