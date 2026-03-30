 import React from "react";
import { useNavigate } from "react-router-dom";

function Navbar() {
  const navigate = useNavigate();

  return (
    <div style={styles.navbar}>
      <div style={styles.logo}>🏥 Hospital System</div>

      <button style={styles.btn} onClick={() => navigate("/login")}>
        Logout
      </button>
    </div>
  );
}

const styles = {
  navbar: {
    display: "flex",
    justifyContent: "space-between",
    padding: "15px 30px",
    background: "linear-gradient(135deg, #3b82f6, #38bdf8)",
    color: "white"
  },
  logo: {
    fontWeight: "bold"
  },
  btn: {
    background: "white",
    border: "none",
    padding: "8px 15px",
    borderRadius: "8px",
    cursor: "pointer"
  }
};

export default Navbar;