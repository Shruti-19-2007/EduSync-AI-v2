import { useState } from "react";
import AttendanceChart from "../components/AttendanceChart";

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

      <div style={styles.profileCard}>
        <h2>{student.name}</h2>
        <p>
          <strong>Roll No:</strong> {student.rollNo}
        </p>
        <p>
          <strong>Class:</strong> {student.class}
        </p>
      </div>

      <AttendanceChart
        present={student.presentDays}
        absent={student.absentDays}
      />
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },

  card: {
    backgroundColor: "#ffffff",
    padding: "25px",
    borderRadius: "10px",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.1)",
    maxWidth: "500px",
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
  },
};
