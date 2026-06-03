import { useState } from "react";
import { signInWithEmailAndPassword } from "firebase/auth";
import { auth } from "../firebase";

export default function LoginPage({ setPage }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      await signInWithEmailAndPassword(auth, email, password);

      if (email === "teacher@gmail.com") {
        setPage("attendance");
      } else if (email === "student@gmail.com") {
        setPage("student");
      } else if (email === "parent@gmail.com") {
        setPage("parent");
      }
    } catch (err) {
      setError("Invalid Email or Password");
    }
  };

  return (
    <div style={styles.container}>
      <h1>EduSync AI</h1>

      <input
        type="email"
        placeholder="Enter Email"
        value={email}
        onChange={(e) => setEmail(e.target.value)}
        style={styles.input}
      />

      <input
        type="password"
        placeholder="Enter Password"
        value={password}
        onChange={(e) => setPassword(e.target.value)}
        style={styles.input}
      />

      <button style={styles.button} onClick={handleLogin}>
        Login
      </button>

      {error && <p style={{ color: "red" }}>{error}</p>}
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
    flexDirection: "column",
    width: "350px",
    margin: "100px auto",
    gap: "15px",
    padding: "30px",
    boxShadow: "0 0 10px rgba(0,0,0,0.2)",
    borderRadius: "10px",
    backgroundColor: "white",
  },

  input: {
    padding: "12px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "12px",
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
