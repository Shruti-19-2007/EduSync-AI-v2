import { useState } from "react";
import { db } from "../firebase";

import { collection, addDoc, serverTimestamp } from "firebase/firestore";

export default function HomeworkManagement() {
  const [title, setTitle] = useState("");
  const [subject, setSubject] = useState("");
  const [task, setTask] = useState("");
  const [deadline, setDeadline] = useState("");

  const createHomework = async () => {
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
    <div style={{ padding: "30px" }}>
      <h1>Homework Management</h1>

      <input
        placeholder="Title"
        value={title}
        onChange={(e) => setTitle(e.target.value)}
      />

      <br />
      <br />

      <input
        placeholder="Subject"
        value={subject}
        onChange={(e) => setSubject(e.target.value)}
      />

      <br />
      <br />

      <textarea
        placeholder="Task"
        value={task}
        onChange={(e) => setTask(e.target.value)}
      />

      <br />
      <br />

      <input
        type="date"
        value={deadline}
        onChange={(e) => setDeadline(e.target.value)}
      />

      <br />
      <br />

      <button onClick={createHomework}>Create Homework</button>
    </div>
  );
}
