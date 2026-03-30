 import React from "react";
import axios from "axios";
import {
  BrowserRouter as Router,
  Routes,
  Route,
  useNavigate,
  useLocation
} from "react-router-dom";
import "./App.css";
import Navbar from "./Navbar";

/* ================= HOME ================= */
function Home() {
  const navigate = useNavigate();

  return (
    <div className="home">
      <h1>Book Your Doctor Appointment Online</h1>
      <p className="subtitle">Fast • Secure • Easy Scheduling</p>

      <button className="start-btn" onClick={() => navigate("/login")}>
        Get Started →
      </button>

      <div className="features">
        <div className="feature-card">👨‍⚕️<h3>Top Doctors</h3></div>
        <div className="feature-card">⚡<h3>Easy Booking</h3></div>
        <div className="feature-card">🔒<h3>Secure Data</h3></div>
      </div>
    </div>
  );
}

/* ================= LOGIN ================= */
function Login() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");

  const login = () => {
    axios.post("http://localhost:8080/api/users/login", { email, password })
      .then(res => {
        if (res.data === "SUCCESS") navigate("/dashboard");
        else if (res.data === "NOT_FOUND") alert("User not found ❌");
        else if (res.data === "WRONG_PASSWORD") alert("Wrong password ❌");
      })
      .catch(() => alert("Server error ❌"));
  };

  return (
    <div className="center">
      <div className="box">
        <h2>Login</h2>
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={login}>Login</button>
        <p onClick={() => navigate("/")}>← Back to Home</p>
        <p onClick={() => navigate("/register")}>New user? Register →</p>
      </div>
    </div>
  );
}

/* ================= REGISTER ================= */
function Register() {
  const navigate = useNavigate();
  const [email, setEmail] = React.useState("");
  const [password, setPassword] = React.useState("");
  const [message, setMessage] = React.useState("");

  const register = () => {
    axios.post("http://localhost:8080/api/users/register", { email, password })
      .then(res => {
        if (res.data === "SUCCESS") {
          setMessage("Registered Successfully ✅");
          setTimeout(() => navigate("/login"), 1500);
        } else if (res.data === "EXISTS") setMessage("User already exists ❌");
        else if (res.data === "INVALID_EMAIL") setMessage("Invalid email ❌");
        else if (res.data === "WEAK_PASSWORD") setMessage("Weak password ❌");
      })
      .catch(() => setMessage("Server error ❌"));
  };

  return (
    <div className="center">
      <div className="box">
        <h2>Register</h2>
        <input placeholder="Email" onChange={e => setEmail(e.target.value)} />
        <input type="password" placeholder="Password" onChange={e => setPassword(e.target.value)} />
        <button onClick={register}>Register</button>
        {message && <p>{message}</p>}
        <p onClick={() => navigate("/login")}>Already have account? Login →</p>
      </div>
    </div>
  );
}

/* ================= DASHBOARD ================= */
function Dashboard() {
  const navigate = useNavigate();
  const [appointments, setAppointments] = React.useState([]);

React.useEffect(() => {
  loadAppointments();
}, []);

const loadAppointments = () => {
  axios.get("http://localhost:8080/api/appointments")
    .then(res => setAppointments(res.data));
};

const cancelAppointment = (id) => {
  axios.delete(`http://localhost:8080/api/appointments/${id}`)
    .then(() => loadAppointments()); // 🔥 auto refresh
};

  return (
    <>
      <Navbar />
 <div className="dashboard">
  <h2>Welcome to your Dashboard</h2>
  <p className="dash-sub">
    Here is an insightful view of your medical activities.
  </p>

  {/* CARDS */}
 <div className="cards">

  {/* DOCTORS CARD */}
  <div className="card blue">
    <div className="card-content">
      <h3>👨‍⚕️ View Doctors</h3>
      <p>Browse our list of specialists</p>

      <button onClick={() => navigate("/doctors")}>
        Browse Doctors
      </button>
    </div>
  </div>

  {/* APPOINTMENT CARD */}
  <div className="card green">
    <div className="card-content">
      <h3>📅 Appointments</h3>
      <p>Book or manage your appointments</p>

      <div className="appointment-actions">
        <button onClick={() => navigate("/book")}>
          Book
        </button>

        <button onClick={() => navigate("/my-appointments")}>
          My Appointments
        </button>
      </div>
    </div>
  </div>

</div>

  {/* TABLE BELOW */}
  <div className="dashboard-table">
    <h3>Your Booked Appointments</h3>

    <table>
      <thead>
        <tr>
          <th>Doctor</th>
          <th>Speciality</th>
          <th>Date</th>
          <th>Time</th>
          <th>Status</th>
          <th>Action</th>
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
        <span className="status">Confirmed</span>
      </td>

      <td>
        <button
          className="cancel-btn"
          onClick={() => cancelAppointment(a.id)}
        >
          Cancel
        </button>
      </td>
    </tr>
  ))}
</tbody>
    </table>
  </div>
</div>
    </>
  );
}

/* ================= DOCTORS ================= */
function Doctors() {
  const [doctors, setDoctors] = React.useState([]);
  const navigate = useNavigate();

  React.useEffect(() => {
    axios.get("http://localhost:8080/api/doctors")
      .then(res => setDoctors(res.data));
  }, []);

  return (
    <>
      <Navbar />

      <div className="doctor-page">
        <h2>Doctors</h2>

        <div className="doctor-grid">
          {doctors.map(d => (
            <div key={d.id} className="doctor-card">
              <h3>{d.name}</h3>
              <p>{d.specialization}</p>

              {/* ✅ UPDATED NAVIGATION */}
              <button onClick={() => navigate("/book", { state: d })}>
                Book →
              </button>
            </div>
          ))}
        </div>

        <button className="back-btn" onClick={() => navigate("/dashboard")}>
          ← Back
        </button>
      </div>
    </>
  );
}

/* ================= BOOK APPOINTMENT ================= */
function BookAppointment() {
  const [doctors, setDoctors] = React.useState([]);
  const [name, setName] = React.useState("");
  const [date, setDate] = React.useState("");
  const [time, setTime] = React.useState("");
  const [doctorId, setDoctorId] = React.useState("");

  const location = useLocation();

  React.useEffect(() => {
    axios.get("http://localhost:8080/api/doctors")
      .then(res => setDoctors(res.data));

    if (location.state) setDoctorId(location.state.id);
  }, [location.state]);

  const bookAppointment = () => {
    if (!name || !date || !time || !doctorId) {
      alert("Fill all fields ❌");
      return;
    }

     axios.post("http://localhost:8080/api/appointments", {
  patientName: name,
  date: date,
  time: time,
  doctor: { id: doctorId }
}).then(() => {
  alert("Booked ✅");

  setName("");
  setDate("");
  setTime("");

  // 🔥 REDIRECT TO DASHBOARD
  window.location.href = "/dashboard";
});
  };

  return (
    <>
      <Navbar />

      <div className="appointment-page">
        <div className="appointment-box">
          <h2>Book Appointment</h2>

          <input placeholder="Name" value={name} onChange={e => setName(e.target.value)} />
          <input type="date" value={date} onChange={e => setDate(e.target.value)} />
          <input type="time" value={time} onChange={e => setTime(e.target.value)} />

          <select value={doctorId} onChange={e => setDoctorId(e.target.value)}>
            <option value="">Select Doctor</option>
            {doctors.map(d => (
              <option key={d.id} value={d.id}>{d.name}</option>
            ))}
          </select>

          <button onClick={bookAppointment}>Book</button>
        </div>
        <button className="back-btn" onClick={() => window.history.back()}>
  ← Back
</button>
      </div>
    </>
  );
}

/* ================= MY APPOINTMENTS ================= */
function MyAppointments() {
  const [appointments, setAppointments] = React.useState([]);

  React.useEffect(() => {
    loadAppointments();
  }, []);

  const loadAppointments = () => {
    axios.get("http://localhost:8080/api/appointments")
      .then(res => setAppointments(res.data));
  };
  return (
    <>
      <Navbar />

      <div className="appointment-page">
        <div className="table-box">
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
        <span className="status">Confirmed</span>
      </td>
    </tr>
  ))}
</tbody>
          </table>
          <button className="back-btn" onClick={() => window.history.back()}>
  ← Back
</button>
        </div>
      </div>
    </>
  );
}

/* ================= ROUTER ================= */
function App() {
  return (
    <Router>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/dashboard" element={<Dashboard />} />
        <Route path="/doctors" element={<Doctors />} />

        {/* ✅ UPDATED ROUTES */}
        <Route path="/book" element={<BookAppointment />} />
        <Route path="/my-appointments" element={<MyAppointments />} />
      </Routes>
    </Router>
  );
}

export default App;