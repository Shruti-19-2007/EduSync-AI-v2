import { useState } from "react";
import { db } from "../firebase";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function HomeworkManagement() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");

  const createHomework = async () => {
    if (!title || !subject || !task || !deadline) {
      alert("Fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "homework"), {
        title,
        subject,
        task,
        deadline,
        createdAt: serverTimestamp(),
      });

      alert("Homework Created");

      setTitle("");
      setSubject("");
      setTask("");
      setDeadline("");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Create Homework</h1>

      <input
        placeholder="Homework Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        style={styles.input}
      />

      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
        style={styles.input}
      />

      <textarea
        placeholder="Task Description"
        value={task}
        onChange={(e) => setTask(e.target.value)}
        style={styles.textarea}
      />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
        style={styles.input}
      />

      <button onClick={createHomework} style={styles.button}>
        Create Homework
      </button>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },

  input: {
    width: "100%",
    padding: "12px",
    marginBottom: "15px",
  },

  textarea: {
    width: "100%",
    height: "120px",
    marginBottom: "15px",
  },

  button: {
    padding: "12px 20px",
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
  },
};
