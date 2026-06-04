import AttendanceChart from "../components/AttendanceChart";

export default function ReportsPage() {
  const totalStudents = 50;
  const presentStudents = 42;
  const absentStudents = 8;

  return (
    <div style={{ padding: "30px" }}>
      <h1>Attendance Reports</h1>

      <div style={styles.cards}>
        <div style={styles.card}>
          <h3>Total Students</h3>
          <p>{totalStudents}</p>
        </div>

        <div style={styles.card}>
          <h3>Present</h3>
          <p>{presentStudents}</p>
        </div>

        <div style={styles.card}>
          <h3>Absent</h3>
          <p>{absentStudents}</p>
        </div>
      </div>

      <AttendanceChart present={presentStudents} absent={absentStudents} />
    </div>
  );
}

const styles = {
  cards: {
    display: "grid",
    gridTemplateColumns: "repeat(3,1fr)",
    gap: "20px",
    marginBottom: "30px",
  },

  card: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    textAlign: "center",
    boxShadow: "0 0 10px rgba(0,0,0,0.1)",
  },
};
