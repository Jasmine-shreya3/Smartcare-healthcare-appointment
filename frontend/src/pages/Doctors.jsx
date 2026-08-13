import { useEffect, useState } from "react";
import { getDoctors } from "../services/api";
import "./Doctors.css";

function Doctors() {
  const [doctors, setDoctors] = useState([]);
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState("");

  useEffect(() => {
    loadDoctors();
  }, []);

  const loadDoctors = async () => {
    try {
      setLoading(true);
      const data = await getDoctors();
      setDoctors(data);
    } catch (err) {
      console.error(err);
      setError("Unable to load doctors from the server.");
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="doctors-page">
      <section className="doctors-hero">
        <p className="section-label">OUR MEDICAL TEAM</p>
        <h1>Meet Our Doctors</h1>
        <p>
          Experienced healthcare professionals dedicated to providing
          compassionate and quality care.
        </p>
      </section>

      <section className="doctors-container">
        {loading && (
          <div className="loading-message">
            Loading doctors...
          </div>
        )}

        {error && (
          <div className="error-message">
            {error}
          </div>
        )}

        {!loading && !error && doctors.length === 0 && (
          <div className="empty-message">
            No doctors found.
          </div>
        )}

        <div className="doctors-grid">
          {doctors.map((doctor) => (
            <div className="doctor-card" key={doctor.id}>
              <div className="doctor-icon">⚕</div>

              <h2>
                {doctor.name || doctor.doctorName}
              </h2>

              <p className="doctor-specialization">
                {doctor.specialization || "Medical Specialist"}
              </p>

              {doctor.email && (
                <p className="doctor-email">
                  {doctor.email}
                </p>
              )}

              <button
                className="doctor-book-btn"
                onClick={() =>
                  (window.location.href = "/appointment")
                }
              >
                Book Appointment
              </button>
            </div>
          ))}
        </div>
      </section>
    </div>
  );
}

export default Doctors;