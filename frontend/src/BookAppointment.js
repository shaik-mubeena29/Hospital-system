import React, { useState, useEffect } from "react";
import axios from "axios";
import Navbar from "./Navbar";

function BookAppointment() {
  const [doctors, setDoctors] = useState([]);
  const [form, setForm] = useState({
    patientName: "",
    doctorId: "",
    date: "",
    time: ""
  });

  useEffect(() => {
    axios.get("http://localhost:8080/api/doctors")
      .then(res => setDoctors(res.data));
  }, []);

  const handleSubmit = () => {
    if (!form.patientName || !form.doctorId || !form.date || !form.time) {
      alert("Please fill all fields");
      return;
    }

    axios.post("http://localhost:8080/api/appointments", form)
      .then(() => {
        alert("Appointment Booked!");
      })
      .catch(() => alert("Error booking"));
  };

  return (
    <>
      <Navbar />

      <div className="container">
        <h2>Book Appointment</h2>

        <input
          placeholder="Patient Name"
          onChange={(e) => setForm({...form, patientName: e.target.value})}
        />

        <select onChange={(e) => setForm({...form, doctorId: e.target.value})}>
          <option>Select Doctor</option>
          {doctors.map(d => (
            <option value={d.id}>{d.name}</option>
          ))}
        </select>

        <input
          type="date"
          onChange={(e) => setForm({...form, date: e.target.value})}
        />

        <input
          type="time"
          onChange={(e) => setForm({...form, time: e.target.value})}
        />

        <button onClick={handleSubmit}>
          Book Now
        </button>

      </div>
    </>
  );
}

export default BookAppointment;