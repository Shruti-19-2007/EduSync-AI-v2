import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function HomeworkPage() {
  const [homeworks, setHomeworks] = useState([]);
  const [selectedFile, setSelectedFile] = useState(null);

  useEffect(() => {
    const fetchHomework = async () => {
      const snapshot = await getDocs(collection(db, "homework"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setHomeworks(data);
    };

    fetchHomework();
  }, []);

  return (
    <div style={{ padding: "30px" }}>
      <h1>Homework</h1>

      {homeworks.map((hw) => (
        <div key={hw.id}>
          <h3>{hw.title}</h3>
          <p>{hw.description}</p>
          <p>Due: {hw.dueDate}</p>
        </div>
      ))}

      <input type="file" onChange={(e) => setSelectedFile(e.target.files[0])} />

      <button>Upload Homework</button>
    </div>
  );
}
