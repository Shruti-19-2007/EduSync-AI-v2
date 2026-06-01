export default function Sidebar({ setPage }) {
  return (
    <div style={styles.sidebar}>
      <h2>duSync AI</h2>

      <button style={styles.button} onClick={() => setPage("attendance")}>
        Attendance
      </button>

      <button style={styles.button} onClick={() => setPage("student")}>
        Student Dashboard
      </button>

      <button style={styles.button} onClick={() => setPage("parent")}>
        Parent Dashboard
      </button>

      <button style={styles.button} onClick={() => setPage("reports")}>
        Reports
      </button>
    </div>
  );
}

const styles = {
  sidebar: {
    width: "250px",
    height: "100vh",
    backgroundColor: "#1565c0",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
    gap: "15px",
  },

  button: {
    padding: "12px",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    backgroundColor: "white",
    color: "#1565c0",
    fontWeight: "bold",
  },
};
