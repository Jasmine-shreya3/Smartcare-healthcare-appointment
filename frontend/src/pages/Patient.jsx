import { useEffect, useState } from "react";
import "./Patient.css";

function Patient() {
  const [patients, setPatients] = useState([]);
  const [search, setSearch] = useState("");

  useEffect(() => {
    fetch("http://localhost:8080/api/patients")
      .then((response) => {
        if (!response.ok) {
          throw new Error("Failed to fetch patients");
        }
        return response.json();
      })
      .then((data) => {
        setPatients(data);
      })
      .catch((error) => {
        console.error("Error fetching patients:", error);
      });
  }, []);

  const filteredPatients = patients.filter((patient) =>
    patient.name?.toLowerCase().includes(search.toLowerCase())
  );

  return (
    <div className="patient-page">

      <section className="patient-hero">
        <div>
          <h1>
            Patient <span>Records.</span>
          </h1>

          <p>
            Manage patient information securely and efficiently in one place.
          </p>
        </div>

        <button>+ Register Patient</button>
      </section>

      <section className="patient-content">

        <div className="patient-search">
          <span>🔍</span>

          <input
            type="text"
            placeholder="Search patients..."
            value={search}
            onChange={(e) => setSearch(e.target.value)}
          />

          <button>Filter</button>
        </div>

        <div className="patient-table">

          <div className="table-header">
            <span>PATIENT</span>
            <span>CONTACT</span>
            <span>GENDER</span>
            <span>AGE</span>
            <span>ACTIONS</span>
          </div>

          {filteredPatients.length > 0 ? (
            filteredPatients.map((patient) => (
              <div className="table-row" key={patient.id}>

                <div>
                  <strong>{patient.name}</strong>
                  <small>Patient #{patient.id}</small>
                </div>

                <div>
                  <span>{patient.email}</span>
                  <small>{patient.phone}</small>
                </div>

                <div>
                  {patient.gender || "N/A"}
                </div>

                <div>
                  {patient.age || "N/A"}
                </div>

                <div className="actions">
                  <button>View</button>
                  <button>Edit</button>
                  <button>Delete</button>
                </div>

              </div>
            ))
          ) : (
            <div className="no-patients">
              No patients found.
            </div>
          )}

        </div>

      </section>
    </div>
  );
}

export default Patient;