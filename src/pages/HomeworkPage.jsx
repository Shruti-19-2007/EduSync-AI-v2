import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs, addDoc } from "firebase/firestore";

export default function HomeworkPage({ userData }) {
  const [homeworks, setHomeworks] = useState([]);
  const [answers, setAnswers] = useState({});

  useEffect(() => {
    if (!userData) return;

    fetchHomework();
  }, [userData]);

  const fetchHomework = async () => {
    try {
      const snapshot = await getDocs(collection(db, "homework"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setHomeworks(data);

      console.log("Homework:", data);
    } catch (error) {
      console.log(error);
    }
  };

  const submitHomework = async (hw) => {
    if (!answers[hw.id]) {
      alert("Please write your answer");
      return;
    }

    try {
      await addDoc(collection(db, "submissions"), {
        studentId: userData.studentId,
        studentName: userData.name,

        homeworkId: hw.id,
        homeworkTitle: hw.title,

        submissionText: answers[hw.id],

        status: "Submitted",
        reviewed: false,
        feedback: "",

        submittedAt: new Date().toLocaleString(),
      });

      alert("Homework Submitted Successfully");

      setAnswers({
        ...answers,
        [hw.id]: "",
      });
    } catch (error) {
      console.log(error);
      alert("Submission Failed");
    }
  };

  return (
    <div style={styles.page}>
      <h1 style={styles.heading}>My Homework</h1>

      {homeworks.length === 0 ? (
        <p>No homework assigned.</p>
      ) : (
        homeworks.map((hw) => (
          <div key={hw.id} style={styles.card}>
            <h2>{hw.title}</h2>

            <p>
              <strong>Subject:</strong> {hw.subject}
            </p>

            <p>
              <strong>Task:</strong> {hw.task}
            </p>

            <p>
              <strong>Deadline:</strong> {hw.deadline}
            </p>

            <textarea
              placeholder="Write your answer here..."
              value={answers[hw.id] || ""}
              onChange={(e) =>
                setAnswers({
                  ...answers,
                  [hw.id]: e.target.value,
                })
              }
              style={styles.textarea}
            />

            <button style={styles.button} onClick={() => submitHomework(hw)}>
              Submit Homework
            </button>
          </div>
        ))
      )}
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

  textarea: {
    width: "100%",
    minHeight: "120px",
    marginTop: "15px",
    padding: "12px",
    borderRadius: "8px",
    border: "1px solid #ccc",
  },

  button: {
    marginTop: "15px",
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    padding: "12px 20px",
    borderRadius: "8px",
    cursor: "pointer",
    fontWeight: "bold",
  },
};
