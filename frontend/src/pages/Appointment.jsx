import React, { useEffect, useState } from "react";
import "./Appointment.css";

const API_URL = "http://localhost:8080/api";

export default function Appointment() {
  const [doctors, setDoctors] = useState([]);

  const [patientName, setPatientName] = useState("");
  const [email, setEmail] = useState("");
  const [doctorId, setDoctorId] = useState("");
  const [appointmentDate, setAppointmentDate] = useState("");
  const [appointmentTime, setAppointmentTime] = useState("");
  const [reason, setReason] = useState("");

  const [loading, setLoading] = useState(false);

  useEffect(() => {
    fetch(`${API_URL}/doctors`)
      .then((response) => {
        if (!response.ok) {
          throw new Error("Could not load doctors");
        }
        return response.json();
      })
      .then((data) => {
        setDoctors(data);
      })
      .catch((error) => {
        console.error("Doctor loading error:", error);
        alert("Could not load doctors. Make sure Spring Boot is running.");
      });
  }, []);

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !patientName ||
      !email ||
      !doctorId ||
      !appointmentDate ||
      !appointmentTime ||
      !reason
    ) {
      alert("Please fill all fields.");
      return;
    }

    setLoading(true);

    const appointmentDateTime = `${appointmentDate}T${appointmentTime}:00`;

    const appointmentData = {
      doctorId: Number(doctorId),
      patientName: patientName,
      email: email,
      appointmentDateTime: appointmentDateTime,
      reason: reason
    };

    console.log("Sending appointment:", appointmentData);

    try {
      const response = await fetch(`${API_URL}/appointments`, {
        method: "POST",
        headers: {
          "Content-Type": "application/json"
        },
        body: JSON.stringify(appointmentData)
      });

      const text = await response.text();

      console.log("Backend response:", text);

      if (!response.ok) {
        throw new Error(text || "Appointment booking failed");
      }

      alert("Appointment booked successfully! 🎉");

      setPatientName("");
      setEmail("");
      setDoctorId("");
      setAppointmentDate("");
      setAppointmentTime("");
      setReason("");
    } catch (error) {
      console.error("Booking error:", error);

      alert(
        "Booking failed.\n\n" +
        error.message +
        "\n\nCheck Eclipse console."
      );
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="appointment-page">

      <section className="appointment-hero">
        <div className="appointment-tag">
          ✦ TRUSTED HEALTHCARE • EASY APPOINTMENTS
        </div>

        <h1>
          Book Your
          <span> Appointment.</span>
        </h1>

        <p>
          Choose your preferred doctor, select a convenient date and time,
          and we'll take care of the rest.
        </p>
      </section>

      <section className="appointment-content">

        <div className="appointment-info">
          <div className="info-item">
            <div className="info-icon">✓</div>
            <div>
              <h3>Trusted Doctors</h3>
              <p>Experienced healthcare professionals</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">◷</div>
            <div>
              <h3>Flexible Scheduling</h3>
              <p>Choose a time that works for you</p>
            </div>
          </div>

          <div className="info-item">
            <div className="info-icon">♡</div>
            <div>
              <h3>Patient First</h3>
              <p>Your health is our priority</p>
            </div>
          </div>
        </div>

        <div className="appointment-form-container">

          <form onSubmit={handleSubmit} className="appointment-form">

            <div className="form-row">

              <div className="form-group">
                <label>Patient Name</label>

                <input
                  type="text"
                  value={patientName}
                  onChange={(e) => setPatientName(e.target.value)}
                  placeholder="Enter patient name"
                />
              </div>

              <div className="form-group">
                <label>Email Address</label>

                <input
                  type="email"
                  value={email}
                  onChange={(e) => setEmail(e.target.value)}
                  placeholder="Enter email"
                />
              </div>

            </div>

            <div className="form-group">
              <label>Select Doctor</label>

              <select
                value={doctorId}
                onChange={(e) => setDoctorId(e.target.value)}
              >
                <option value="">-- Select Doctor --</option>

                {doctors.map((doctor) => (
                  <option key={doctor.id} value={doctor.id}>
                    {doctor.name} — {doctor.specialization}
                  </option>
                ))}
              </select>
            </div>

            <div className="form-row">

              <div className="form-group">
                <label>Appointment Date</label>

                <input
                  type="date"
                  value={appointmentDate}
                  onChange={(e) => setAppointmentDate(e.target.value)}
                />
              </div>

              <div className="form-group">
                <label>Preferred Time</label>

                <select
                  value={appointmentTime}
                  onChange={(e) => setAppointmentTime(e.target.value)}
                >
                  <option value="">-- Select Time --</option>
                  <option value="09:00">09:00 AM</option>
                  <option value="10:00">10:00 AM</option>
                  <option value="11:00">11:00 AM</option>
                  <option value="12:00">12:00 PM</option>
                  <option value="13:00">01:00 PM</option>
                  <option value="14:00">02:00 PM</option>
                  <option value="15:00">03:00 PM</option>
                  <option value="16:00">04:00 PM</option>
                  <option value="17:00">05:00 PM</option>
                </select>
              </div>

            </div>

            <div className="form-group">
              <label>Reason for Visit</label>

              <textarea
                value={reason}
                onChange={(e) => setReason(e.target.value)}
                placeholder="Enter reason for visit"
                rows="5"
              />
            </div>

            <button
              type="submit"
              className="booking-button"
              disabled={loading}
            >
              {loading ? "Booking..." : "Book Appointment →"}
            </button>

          </form>
        </div>

      </section>

    </div>
  );
}