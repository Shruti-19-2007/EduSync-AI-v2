import logo from "../assets/edusync-logo.png";
import { signOut } from "firebase/auth";
import { auth } from "../firebase";

export default function Sidebar({ setPage, role }) {
  console.log("Sidebar Role:", role);
  {
    /*Logout Function */
  }
  const handleLogout = async () => {
    try {
      await signOut(auth);

      // Return to Login Page
      setPage("login");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.sidebar}>
      {/* Logo */}
      <div style={styles.logoContainer}>
        <img src={logo} alt="EduSync AI" style={styles.logo} />
        <h2>EduSync AI</h2>
      </div>
      {/* Teacher Menu */}
      {role === "teacher" && (
        <>
          <button style={styles.button} onClick={() => setPage("attendance")}>
            Attendance
          </button>

          <button style={styles.button} onClick={() => setPage("reports")}>
            Reports
          </button>

          <button
            style={styles.button}
            onClick={() => setPage("notifications")}
          >
            Notifications
          </button>

          <button style={styles.button} onClick={() => setPage("ptmscheduler")}>
            PTM Scheduler
          </button>

          <button
            style={styles.button}
            onClick={() => setPage("homeworkmanagement")}
          >
            Homework Management
          </button>

          <button style={styles.button} onClick={() => setPage("submissions")}>
            Student Submissions
          </button>
        </>
      )}
      {/* Student Menu */}
      {role === "student" && (
        <>
          <button style={styles.button} onClick={() => setPage("student")}>
            Student Dashboard
          </button>

          <button style={styles.button} onClick={() => setPage("homework")}>
            Homework
          </button>

          <button style={styles.button} onClick={() => setPage("history")}>
            Attendance History
          </button>

          <button
            style={styles.button}
            onClick={() => setPage("notifications")}
          >
            Notifications
          </button>
        </>
      )}
      {/* Parent Menu */}
      {role === "parent" && (
        <>
          <button style={styles.button} onClick={() => setPage("parent")}>
            Parent Dashboard
          </button>

          <button style={styles.button} onClick={() => setPage("ptm")}>
            PTM
          </button>

          <button style={styles.button} onClick={() => setPage("history")}>
            Attendance History
          </button>

          <button
            style={styles.button}
            onClick={() => setPage("notifications")}
          >
            Notifications
          </button>
        </>
      )}
      <button onClick={handleLogout} style={styles.linkButton}>
        Logout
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

  sidebar: {
    width: "250px",
    minHeight: "100vh",
    backgroundColor: "#1565c0",
    color: "white",
    padding: "20px",
    display: "flex",
    flexDirection: "column",
  },

  button: {
    padding: "14px",
    marginBottom: "10px",
    border: "none",
    borderRadius: "8px",
    cursor: "pointer",
    backgroundColor: "white",
    color: "#1565c0",
    fontWeight: "bold",
    fontSize: "15px",
  },

  link: {
    textDecoration: "none",
    backgroundColor: "white",
    color: "#1565c0",
    padding: "14px",
    borderRadius: "8px",
    textAlign: "center",
    fontWeight: "bold",
    marginBottom: "10px",
  },

  linkButton: {
    padding: "12px",
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
    textAlign: "center",
    fontWeight: "bold",
  },
};
