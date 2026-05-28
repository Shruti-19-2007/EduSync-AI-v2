export default function ParentDashboard() {
  const student = {
    name: "Rahul Sharma",
    class: "10th Standard",
    attendance: "92%",
    homework: "2 Pending",
    ptm: "Friday - 11:00 AM",
  };

  return (
    <div style={styles.container}>
      <h1>Parent Dashboard</h1>

      <div style={styles.cardContainer}>
        <div style={styles.card}>
          <h3>Student Name</h3>
          <p>{student.name}</p>
        </div>

        <div style={styles.card}>
          <h3>Class</h3>
          <p>{student.class}</p>
        </div>

        <div style={styles.card}>
          <h3>Attendance</h3>
          <p>{student.attendance}</p>
        </div>

        <div style={styles.card}>
          <h3>Homework</h3>
          <p>{student.homework}</p>
        </div>

        <div style={styles.card}>
          <h3>PTM Schedule</h3>
          <p>{student.ptm}</p>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f4f6f9",
    minHeight: "100vh",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(3, 1fr)",
    gap: "20px",
    marginTop: "30px",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 0px 8px rgba(0,0,0,0.1)",
    textAlign: "center",
  },
};
