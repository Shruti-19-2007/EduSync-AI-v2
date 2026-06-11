import { useState } from "react";

import { auth, db } from "../firebase";

import { signInWithEmailAndPassword } from "firebase/auth";

import { collection, getDocs } from "firebase/firestore";

export default function LoginPage({ setPage, setRole, setUserData }) {
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [error, setError] = useState("");

  const handleLogin = async () => {
    try {
      const userCredential = await signInWithEmailAndPassword(
        auth,
        email,
        password
      );

      const loggedInEmail = userCredential.user.email.trim().toLowerCase();

      let userFound = null;

      // Check USERS collection (Teachers + Parents)

      const usersSnapshot = await getDocs(collection(db, "users"));

      usersSnapshot.forEach((doc) => {
        const data = doc.data();

        if (data.email?.trim().toLowerCase() === loggedInEmail) {
          userFound = {
            id: doc.id,
            ...data,
          };
        }
      });

      // If not found check STUDENTS collection

      if (!userFound) {
        const studentsSnapshot = await getDocs(collection(db, "students"));

        studentsSnapshot.forEach((doc) => {
          const data = doc.data();

          if (data.email?.trim().toLowerCase() === loggedInEmail) {
            userFound = {
              id: doc.id,
              ...data,
            };
          }
        });
      }

      // No matching record

      if (!userFound) {
        alert("User record not found in Firestore");
        return;
      }

      console.log("Logged User:", userFound);

      setUserData(userFound);

      setRole(userFound.role);

      if (userFound.role === "teacher") {
        setPage("attendance");
      } else if (userFound.role === "student") {
        setPage("student");
      } else if (userFound.role === "parent") {
        setPage("parent");
      } else {
        alert("Invalid role");
      }
    } catch (error) {
      console.log(error);
      alert(error.message);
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
