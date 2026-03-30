import React, { useEffect, useState } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function MyAppointments() {
  const [appointments, setAppointments] = useState([]);

  useEffect(() => {
    axios.get("http://localhost:8080/api/appointments")
      .then(res => setAppointments(res.data));
  }, []);

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>My Appointments</h2>

        <table>
          <thead>
            <tr>
              <th>Doctor</th>
              <th>Speciality</th>
              <th>Date</th>
              <th>Time</th>
              <th>Status</th>
            </tr>
          </thead>

          <tbody>
            {appointments.map(a => (
              <tr key={a.id}>
                <td>{a.doctor.name}</td>
                <td>{a.doctor.specialization}</td>
                <td>{a.date}</td>
                <td>{a.time}</td>
                <td>
                  <span className="status confirmed">Confirmed</span>
                </td>
              </tr>
            ))}
          </tbody>
        </table>

      </div>
    </>
  );
}

export default MyAppointments;