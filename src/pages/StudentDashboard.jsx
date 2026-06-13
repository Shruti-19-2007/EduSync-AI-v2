import AttendanceChart from "../components/AttendanceChart";
import NotificationForm from "../components/NotificationForm";
import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function StudentDashboard({ userData }) {
  console.log("Student Dashboard User:", userData);
  const [attendanceRecords, setAttendanceRecords] = useState([]);
  const [attendancePercentage, setAttendancePercentage] = useState(0);
  const [presentDays, setPresentDays] = useState(0);
  const [absentDays, setAbsentDays] = useState(0);

  useEffect(() => {
    if (!userData) return;

    fetchAttendance();
  }, [userData]);

  const fetchAttendance = async () => {
    try {
      const snapshot = await getDocs(collection(db, "attendance"));

      const records = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const studentRecords = records.filter(
        (record) => record.studentId === userData.studentId
      );

      setAttendanceRecords(studentRecords);

      const present = studentRecords.filter(
        (record) => record.status === "present"
      ).length;

      const absent = studentRecords.filter(
        (record) => record.status === "absent"
      ).length;

      const total = present + absent;

      const percentage = total > 0 ? ((present / total) * 100).toFixed(1) : 0;

      setPresentDays(present);
      setAbsentDays(absent);
      setAttendancePercentage(percentage);
    } catch (error) {
      console.log(error);
    }
  };

  if (!userData) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Loading Student Data...</h2>
      </div>
    );
  }

  console.log("Present Days:", presentDays);
  console.log("Absent Days:", absentDays);
  console.log("Attendance Records:", attendanceRecords);
  console.log("Student ID:", userData.studentId);

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Student Dashboard</h1>

      {/* Summary Cards */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>Student ID</h3>
          <p>{userData.studentId}</p>
        </div>

        <div style={styles.card}>
          <h3>Class</h3>
          <p>{userData.class}</p>
        </div>

        <div style={styles.card}>
          <h3>Parent ID</h3>
          <p>{userData.parentId}</p>
        </div>
      </div>

      {/* Profile */}
      <div style={styles.profileCard}>
        <h2>{userData.name}</h2>

        <p>
          <strong>Email:</strong> {userData.email}
        </p>

        <p>
          <strong>Student ID:</strong> {userData.studentId}
        </p>

        <p>
          <strong>Class:</strong> {userData.class}
        </p>

        <p>
          <strong>Parent ID:</strong> {userData.parentId}
        </p>
      </div>

      {/* Demo Homework Cards */}
      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>Total Homework</h3>
          <p>12</p>
        </div>

        <div style={styles.card}>
          <h3>Pending Homework</h3>
          <p>4</p>
        </div>

        <div style={styles.card}>
          <h3>Attendance</h3>
          <p>{attendancePercentage}%</p>
        </div>
      </div>

      {/* Attendance Chart */}
      <AttendanceChart present={presentDays} absent={absentDays} />

      {/* Attendance History */}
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
            {attendanceRecords
              .slice(-5)
              .reverse()
              .map((record) => (
                <tr key={record.id}>
                  <td style={styles.td}>{record.date}</td>

                  <td
                    style={{
                      ...styles.td,
                      color: record.status === "present" ? "green" : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {record.status}
                  </td>
                </tr>
              ))}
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
    backgroundColor: "#f5f7fb",
    minHeight: "100vh",
  },

  heading: {
    color: "#1565c0",
    marginBottom: "25px",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginBottom: "25px",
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
    padding: "25px",
    borderRadius: "10px",
    marginBottom: "25px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  historyCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginTop: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "15px",
  },

  th: {
    backgroundColor: "#1565c0",
    color: "white",
    padding: "12px",
    border: "1px solid #ddd",
  },

  td: {
    padding: "12px",
    border: "1px solid #ddd",
  },
};
