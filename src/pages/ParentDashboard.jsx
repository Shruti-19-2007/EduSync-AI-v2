import AttendanceChart from "../components/AttendanceChart";
import NotificationsForm from "../components/NotificationForm";

import logo from "../assets/edusync-logo.png";

export default function ParentDashboard() {
  const student = {
    name: "Rahul Sharma",
    rollNo: "101",
    class: "TE Computer",
    attendance: 92,
    presentDays: 46,
    absentDays: 4,
    parentName: "Mr. Sharma",
    contact: "9876543210",
  };

  return (
    <div style={styles.container}>
      <h1>Parent Dashboard</h1>

      {/* Student Information */}
      <div style={styles.profileCard}>
        <h2>{student.name}</h2>

        <p>
          <strong>Roll No:</strong> {student.rollNo}
        </p>

        <p>
          <strong>Class:</strong> {student.class}
        </p>

        <p>
          <strong>Parent:</strong> {student.parentName}
        </p>

        <p>
          <strong>Contact:</strong> {student.contact}
        </p>
      </div>

      <div style={styles.logoContainer}>
        <img src={logo} alt="EduSync AI" style={styles.logo} />
        <h1>EduSync AI</h1>
      </div>

      {/* Attendance Summary */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>Attendance %</h3>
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

      {/* Attendance Chart */}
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

      {/* Teacher Message */}
      <div style={styles.noticeCard}>
        <h2>Teacher Notice</h2>
        <p>
          Rahul has maintained good attendance this month. Keep encouraging
          regular attendance.
        </p>
      </div>
      <NotificationsForm />
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },

  profileCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
    marginBottom: "20px",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginBottom: "30px",
  },

  card: {
    backgroundColor: "#1565c0",
    color: "white",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
  },

  historyCard: {
    marginTop: "30px",
  },

  noticeCard: {
    marginTop: "30px",
    padding: "20px",
    backgroundColor: "#fff3cd",
    borderRadius: "10px",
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
