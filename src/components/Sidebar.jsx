import logo from "../assets/edusync-logo.png";

export default function Sidebar({ setPage }) {
  return (
    <div style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logoContainer}>
        <img src={logo} alt="EduSync AI" style={styles.logo} />
        <h2>EduSync AI</h2>
      </div>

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
  logoContainer: {
    display: "flex",
    flexDirection: "column",
    alignItems: "center",
    marginBottom: "20px",
  },

  logo: {
    width: "100px",
    height: "100px",
    objectFit: "contain",
    marginBottom: "10px",
  },
};
