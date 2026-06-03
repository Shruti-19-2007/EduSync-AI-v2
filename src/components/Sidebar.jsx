import logo from "../assets/edusync-logo.png";
import { Link } from "react-router-dom";

export default function Sidebar({ setPage }) {
  return (
    <div style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logoContainer}>
        <img src={logo} alt="EduSync AI" style={styles.logo} />
        <h2>EduSync AI</h2>
      </div>

      <Link to="/attendance" style={styles.link}>
        Attendance
      </Link>

      <Link to="/student" style={styles.link}>
        Student Dashboard
      </Link>

      <Link to="/parent" style={styles.link}>
        Parent Dashboard
      </Link>

      <Link to="/reports" style={styles.link}>
        Reports
      </Link>
    </div>
  );
}

const styles = {
  logoContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "20px",
  },

  logo: {
    width: "100px",
    height: "100px",
    objectFit: "contain",
    marginBottom: "10px",
  },

  sidebar: {
    width: "250px",
    minHeight: "100vh",
    backgroundColor: "#1565c0",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },

  button: {
    padding: "14px",
    marginBottom: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "white",
    color: "#1565c0",
    fontWeight: "bold",
    fontSize: "15px",
  },

  link: {
    textDecoration: "none",
    backgroundColor: "white",
    color: "#1565c0",
    padding: "14px",
    borderRadius: "8px",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: "10px",
  },
};
