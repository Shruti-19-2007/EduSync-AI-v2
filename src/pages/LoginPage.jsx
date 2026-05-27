export default function LoginPage() {
  return (
    <div style={styles.container}>
      <div style={styles.card}>
        <h1 style={styles.title}>EduSync AI</h1>

        <p style={styles.subtitle}>Smart School Management System</p>

        <input type="email" placeholder="Enter Email" style={styles.input} />

        <input
          type="password"
          placeholder="Enter Password"
          style={styles.input}
        />

        <button style={styles.button}>Login</button>
      </div>
    </div>
  );
}

const styles = {
  container: {
    height: "100vh",
    backgroundColor: "#e3f2fd",
    display: "flex",
    justifyContent: "center",
    alignItems: "center",
  },

  card: {
    backgroundColor: "white",
    padding: "40px",
    borderRadius: "10px",
    width: "320px",
    textAlign: "center",
    boxShadow: "0px 0px 10px rgba(0,0,0,0.2)",
  },

  title: {
    color: "#1565c0",
    marginBottom: "10px",
  },

  subtitle: {
    marginBottom: "20px",
    color: "gray",
  },

  input: {
    width: "100%",
    padding: "10px",
    marginBottom: "15px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  button: {
    width: "100%",
    padding: "10px",
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
