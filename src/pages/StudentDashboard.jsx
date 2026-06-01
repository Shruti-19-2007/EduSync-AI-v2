import { useState } from "react";
import AttendanceChart from "../components/AttendanceChart";
import NotificationsForm from "../components/NotificationForm";
import logo from "../assets/edusync-logo.png";

export default function StudentDashboard() {
  const [student] = useState({
    name: "Rahul Sharma",
    rollNo: "101",
    class: "TE Computer",
    attendance: 92,
    presentDays: 46,
    absentDays: 4,
  });

  return (
    <div style={styles.container}>
      <h1>Student Dashboard</h1>

      {/* Summary Cards */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>Attendance</h3>
          <p>{student.attendance}%</p>
        </div>

        <div style={styles.card}>
          <h3>Present Days</h3>
          <p>{student.presentDays}</p>
        </div>

        <div style={styles.card}>
          <h3>Absent Days</h3>
          <p>{student.absentDays}</p>
        </div>
      </div>

      {/* logo */}
      <div style={styles.logoContainer}>
        <img src={logo} alt="EduSync AI" style={styles.logo} />
        <h1>EduSync AI</h1>
      </div>

      {/* Student Profile */}
      <div style={styles.profileCard}>
        <h2>{student.name}</h2>

        <p>
          <strong>Roll No:</strong> {student.rollNo}
        </p>

        <p>
          <strong>Class:</strong> {student.class}
        </p>
      </div>

      {/* Attendance Analytics */}
      <AttendanceChart
        present={student.presentDays}
        absent={student.absentDays}
      />

      {/* Recent Attendance */}
      <div style={styles.historyCard}>
        <h2>Recent Attendance</h2>

        <table style={styles.table}>
          <thead>
            <tr>
              <th style={styles.th}>Date</th>
              <th style={styles.th}>Status</th>
            </tr>
          </thead>

          <tbody>
            <tr>
              <td style={styles.td}>31-05-2026</td>
              <td style={styles.td}>Present</td>
            </tr>

            <tr>
              <td style={styles.td}>30-05-2026</td>
              <td style={styles.td}>Absent</td>
            </tr>

            <tr>
              <td style={styles.td}>29-05-2026</td>
              <td style={styles.td}>Present</td>
            </tr>
          </tbody>
        </table>
      </div>
      <NotificationsForm />
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginBottom: "20px",
  },

  card: {
    backgroundColor: "#1565c0",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
  },

  profileCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    marginBottom: "30px",
  },

  historyCard: {
    marginTop: "30px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  },

  th: {
    border: "1px solid #ccc",
    padding: "12px",
    backgroundColor: "#1565c0",
    color: "white",
  },

  td: {
    border: "1px solid #ccc",
    padding: "12px",
  },

  logoContainer: {
    display: "flex",
    alignItems: "center",
    gap: "15px",
    marginBottom: "20px",
  },

  logo: {
    width: "80px",
    height: "80px",
    objectFit: "contain",
  },
};
