import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function AttendanceHistory({ userData }) {
  const [records, setRecords] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    if (!userData) return;

    fetchAttendance();
  }, [userData]);

  const fetchAttendance = async () => {
    try {
      const snapshot = await getDocs(collection(db, "attendance"));

      const attendanceData = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const studentRecords = attendanceData.filter(
        (record) => record.studentId === userData.studentId
      );

      setRecords(studentRecords);
      setLoading(false);
    } catch (error) {
      console.log("Attendance Error:", error);
      setLoading(false);
    }
  };

  if (!userData) {
    return (
      <div style={{ padding: "30px" }}>
        <h2>Loading User Data...</h2>
      </div>
    );
  }

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Attendance History</h1>

      {/* Student Profile */}
      <div style={styles.profileCard}>
        <h2>{userData.name}</h2>

        <p>
          <strong>Student ID:</strong> {userData.studentId}
        </p>

        <p>
          <strong>Class:</strong> {userData.class}
        </p>

        <p>
          <strong>Email:</strong> {userData.email}
        </p>
      </div>

      {/* Attendance Table */}
      <div style={styles.tableContainer}>
        {loading ? (
          <p>Loading attendance records...</p>
        ) : records.length === 0 ? (
          <p>No attendance records found.</p>
        ) : (
          <table style={styles.table}>
            <thead>
              <tr>
                <th style={styles.th}>Student Name</th>
                <th style={styles.th}>Status</th>
                <th style={styles.th}>Date</th>
              </tr>
            </thead>

            <tbody>
              {records.map((record) => (
                <tr key={record.id}>
                  <td style={styles.td}>{record.studentName}</td>

                  <td
                    style={{
                      ...styles.td,
                      color: record.status === "Present" ? "green" : "red",
                      fontWeight: "bold",
                    }}
                  >
                    {record.status}
                  </td>

                  <td style={styles.td}>{record.date}</td>
                </tr>
              ))}
            </tbody>
          </table>
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f4f7fc",
    minHeight: "100vh",
  },

  heading: {
    color: "#1565c0",
    marginBottom: "20px",
  },

  profileCard: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    marginBottom: "20px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  tableContainer: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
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
    textAlign: "center",
  },
};
