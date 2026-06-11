import { useEffect, useState } from "react";
import AttendanceChart from "../components/AttendanceChart";
import NotificationForm from "../components/NotificationForm";

export default function StudentDashboard({ userData }) {
  console.log("Student Dashboard Loaded");
  const [student, setStudent] = useState(null);

  useEffect(() => {
    if (userData) {
      setStudent({
        name: userData.name,
        class: userData.class,
        studentId: userData.studentId,
        attendance: 92,
        presentDays: 46,
        absentDays: 4,
      });
    }
  }, [userData]);

  if (!student) {
    return <h2>Loading...</h2>;
  }

  return (
    <div style={styles.container}>
      <h1
        style={{
          marginBottom: "30px",
          color: "#1565c0",
        }}
      >
        Student Dashboard
      </h1>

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

      {/* Student Profile */}
      <div style={styles.profileCard}>
        <h2>{student.name}</h2>

        <p>
          <strong>Student ID:</strong> {student.studentId}
        </p>

        <p>
          <strong>Class:</strong> {student.class}
        </p>
      </div>

      <div style={styles.card}>
        <h3>Total Homework</h3>
        <p>12</p>
      </div>

      <div style={styles.card}>
        <h3>Pending</h3>
        <p>4</p>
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
      <NotificationForm />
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
    padding: "25px",
    borderRadius: "12px",
    textAlign: "center",
    boxShadow: "0 4px 10px rgba(0,0,0,0.1)",
  },

  profileCard: {
    backgroundColor: "white",
    padding: "25px",
    borderRadius: "12px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
    marginTop: "20px",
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
