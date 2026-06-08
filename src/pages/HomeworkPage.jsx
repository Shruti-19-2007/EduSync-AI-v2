import { useEffect, useState } from "react";

import { db, storage } from "../firebase";

import { collection, getDocs, addDoc } from "firebase/firestore";

import { ref, uploadBytes, getDownloadURL } from "firebase/storage";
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

  const uploadHomework = async (homeworkId) => {
    if (!selectedFile) {
      alert("Select File");
      return;
    }

    try {
      const fileRef = ref(storage, `submissions/${selectedFile.name}`);

      await uploadBytes(fileRef, selectedFile);

      const downloadURL = await getDownloadURL(fileRef);

      const homeworkTitle =
        homeworks.find((hw) => hw.id === homeworkId)?.title || "";

      await addDoc(collection(db, "submissions"), {
        studentName: "Rahul Sharma",

        homeworkTitle,

        homeworkId,

        fileUrl: downloadURL,

        status: "Submitted",

        submittedAt: new Date().toLocaleString(),
      });

      alert("Homework Submitted");
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>My Homework</h1>

      {homeworks.map((hw) => (
        <div key={hw.id} style={styles.card}>
          <h2 style={styles.title}>{hw.title}</h2>

          <p>
            <strong>Subject:</strong> {hw.subject}
          </p>

          <p>
            <strong>Task:</strong> {hw.task}
          </p>

          <p>
            <strong>Deadline:</strong> {hw.deadline}
          </p>

          <input
            type="file"
            onChange={(e) => setSelectedFile(e.target.files[0])}
            style={styles.fileInput}
          />

          <button style={styles.button} onClick={() => uploadHomework(hw.id)}>
            Submit Homework
          </button>
        </div>
      ))}
    </div>
  );
}

const styles = {
  page: {
    padding: "30px",
    backgroundColor: "#f4f7fc",
    minHeight: "100vh",
  },

  heading: {
    color: "#1565c0",
    marginBottom: "25px",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    borderRadius: "12px",
    marginBottom: "20px",
    boxShadow: "0 4px 12px rgba(0,0,0,0.1)",
  },

  title: {
    color: "#1565c0",
    marginBottom: "10px",
  },

  fileInput: {
    marginTop: "15px",
    marginRight: "15px",
  },

  button: {
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    padding: "10px 20px",
    borderRadius: "6px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
