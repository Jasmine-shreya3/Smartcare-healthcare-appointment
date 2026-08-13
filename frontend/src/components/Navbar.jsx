import { Link } from "react-router-dom";
import "./Navbar.css";

function Navbar() {
  return (
    <nav className="navbar">

      <div className="navbar-brand">
        <div className="brand-icon">✚</div>

        <div>
          <h2>SmartCare</h2>
          <span>Healthcare</span>
        </div>
      </div>

      <div className="nav-links">
        <Link to="/">Home</Link>

        <Link to="/doctors">
          Doctors
        </Link>

        <Link to="/appointment">
          Appointments
        </Link>

        <Link to="/patients">
          Patients
        </Link>
      </div>

      <Link
        to="/appointment"
        className="nav-button"
      >
        Book Appointment
      </Link>

    </nav>
  );
}

export default Navbar;