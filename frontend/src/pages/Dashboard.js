import { useNavigate } from "react-router-dom";
import "./Dashboard.css";

function Dashboard() {
  const navigate = useNavigate();

  return (
    <div className="dashboard">
      <h2>Welcome to your dashboard!</h2>

      <div className="cards">
        <div className="card" onClick={() => navigate("/doctors")}>
          👨‍⚕️ View Doctors
        </div>

        <div className="card" onClick={() => navigate("/appointments")}>
          📅 Appointments
        </div>
      </div>

      <h3>Recent Appointments</h3>

      <table>
        <thead>
          <tr>
            <th>Doctor</th>
            <th>Speciality</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          <tr>
            <td>Dr. Ramesh</td>
            <td>Cardiology</td>
            <td>2026-03-25</td>
            <td className="confirmed">Confirmed</td>
          </tr>
        </tbody>
      </table>
    </div>
  );
}

export default Dashboard;