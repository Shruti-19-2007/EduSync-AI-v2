export default function Dashboard() {
  return (
    <div style={styles.container}>
      {/* Sidebar */}
      <div style={styles.sidebar}>
        <h2>EduSync AI</h2>

        <p>Dashboard</p>
        <p>Attendance</p>
        <p>Homework</p>
        <p>PTM Schedule</p>
        <p>Notifications</p>
      </div>

      {/* Main Content */}
      <div style={styles.main}>
        <h1>School Dashboard</h1>

        <div style={styles.cardContainer}>
          <div style={styles.card}>
            <h3>Attendance</h3>
            <p>Present: 92%</p>
          </div>

          <div style={styles.card}>
            <h3>Homework</h3>
            <p>5 Pending Tasks</p>
          </div>

          <div style={styles.card}>
            <h3>PTM Meetings</h3>
            <p>2 Meetings Today</p>
          </div>

          <div style={styles.card}>
            <h3>Notifications</h3>
            <p>3 New Alerts</p>
          </div>
        </div>
      </div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    height: "100vh",
    backgroundColor: "#f4f6f9",
  },

  sidebar: {
    width: "220px",
    backgroundColor: "#1565c0",
    color: "white",
    padding: "20px",
  },

  main: {
    flex: 1,
    padding: "30px",
  },

  cardContainer: {
    display: "grid",
    gridTemplateColumns: "repeat(2, 1fr)",
    gap: "20px",
    marginTop: "30px",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0px 0px 8px rgba(0,0,0,0.1)",
  },
};
