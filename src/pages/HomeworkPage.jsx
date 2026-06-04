import { useState, useEffect } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";

export default function HomeworkPage() {
  const [homeworks, setHomeworks] = useState([]);
  const [title, setTitle] = useState("");

  const addHomework = async () => {
    await addDoc(collection(db, "homework"), {
      title,
    });

    setTitle("");
    fetchHomework();
  };

  const fetchHomework = async () => {
    const snapshot = await getDocs(collection(db, "homework"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setHomeworks(data);
  };

  useEffect(() => {
    fetchHomework();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Homework</h1>

      <input
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        placeholder="Homework"
      />

      <button onClick={addHomework}>Add Homework</button>

      {homeworks.map((hw) => (
        <p key={hw.id}>{hw.title}</p>
      ))}
    </div>
  );
}
