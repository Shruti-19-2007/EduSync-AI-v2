import { useEffect, useState } from "react";

import { db } from "../firebase";

import {
  collection,
  addDoc,
  getDocs,
  deleteDoc,
  updateDoc,
  doc,
  serverTimestamp,
} from "firebase/firestore";

export default function HomeworkManagement() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");

  const [homeworks, setHomeworks] = useState([]);

  const [editingId, setEditingId] = useState(null);

  useEffect(() => {
    fetchHomework();
  }, []);

  const fetchHomework = async () => {
    const snapshot = await getDocs(collection(db, "homework"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setHomeworks(data);
  };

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

      clearForm();

      fetchHomework();

      alert("Homework Created Successfully");
    } catch (error) {
      console.log(error);
    }
  };

  const deleteHomework = async (id) => {
    try {
      await deleteDoc(doc(db, "homework", id));

      fetchHomework();

      alert("Homework Deleted");
    } catch (error) {
      console.log(error);
    }
  };

  const editHomework = (hw) => {
    setEditingId(hw.id);

    setTitle(hw.title);
    setSubject(hw.subject);
    setTask(hw.task);
    setDeadline(hw.deadline);
  };

  const updateHomework = async () => {
    try {
      await updateDoc(doc(db, "homework", editingId), {
        title,
        subject,
        task,
        deadline,
      });

      clearForm();

      fetchHomework();

      alert("Homework Updated");
    } catch (error) {
      console.log(error);
    }
  };

  const clearForm = () => {
    setTitle("");
    setSubject("");
    setTask("");
    setDeadline("");
    setEditingId(null);
  };

  return (
    <div style={styles.container}>
      <h1>Homework Management</h1>

      <div style={styles.form}>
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

        {editingId ? (
          <button style={styles.button} onClick={updateHomework}>
            Update Homework
          </button>
        ) : (
          <button style={styles.button} onClick={createHomework}>
            Create Homework
          </button>
        )}
      </div>

      <h2 style={{ marginTop: "40px" }}>Existing Homework</h2>

      {homeworks.map((hw) => (
        <div key={hw.id} style={styles.card}>
          <h3>{hw.title}</h3>

          <p>
            <strong>Subject:</strong> {hw.subject}
          </p>

          <p>
            <strong>Task:</strong> {hw.task}
          </p>

          <p>
            <strong>Deadline:</strong> {hw.deadline}
          </p>

          <div style={styles.actions}>
            <button style={styles.editButton} onClick={() => editHomework(hw)}>
              Edit
            </button>

            <button
              style={styles.deleteButton}
              onClick={() => deleteHomework(hw.id)}
            >
              Delete
            </button>
          </div>
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    background: "#f4f7fc",
    minHeight: "100vh",
  },

  form: {
    background: "white",
    padding: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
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
    padding: "12px",
  },

  button: {
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    padding: "12px 20px",
    cursor: "pointer",
    borderRadius: "5px",
  },

  card: {
    background: "white",
    padding: "20px",
    marginTop: "15px",
    borderRadius: "10px",
    boxShadow: "0 2px 8px rgba(0,0,0,0.1)",
  },

  actions: {
    marginTop: "15px",
    display: "flex",
    gap: "10px",
  },

  editButton: {
    backgroundColor: "#2e7d32",
    color: "white",
    border: "none",
    padding: "10px 15px",
    cursor: "pointer",
    borderRadius: "5px",
  },

  deleteButton: {
    backgroundColor: "#d32f2f",
    color: "white",
    border: "none",
    padding: "10px 15px",
    cursor: "pointer",
    borderRadius: "5px",
  },
};
