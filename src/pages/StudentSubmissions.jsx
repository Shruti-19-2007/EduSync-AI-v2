import { useEffect, useState } from "react";
import { db } from "../firebase";

import { collection, getDocs, doc, updateDoc } from "firebase/firestore";

export default function StudentSubmissions() {
  const [submissions, setSubmissions] = useState([]);
  const [feedbacks, setFeedbacks] = useState({});

  useEffect(() => {
    fetchSubmissions();
  }, []);

  const fetchSubmissions = async () => {
    const snapshot = await getDocs(collection(db, "submissions"));

    const data = snapshot.docs.map((docItem) => ({
      id: docItem.id,
      ...docItem.data(),
    }));

    setSubmissions(data);
  };

  const saveFeedback = async (submissionId) => {
    try {
      await updateDoc(doc(db, "submissions", submissionId), {
        feedback: feedbacks[submissionId] || "",
      });

      alert("Feedback Saved");
      fetchSubmissions();
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Student Submissions</h1>

      {submissions.map((submission) => (
        <div key={submission.id} style={styles.card}>
          <h3>{submission.homeworkTitle}</h3>

          <p>
            <strong>Student:</strong> {submission.studentName}
          </p>

          <p>
            <strong>Submitted:</strong> {submission.submittedAt}
          </p>

          <p>
            <strong>Status:</strong> {submission.status}
          </p>

          <p>
            <strong>Answer:</strong>
          </p>

          <div style={styles.answerBox}>{submission.submissionText}</div>

          <textarea
            placeholder="Teacher Feedback"
            value={feedbacks[submission.id] || ""}
            onChange={(e) =>
              setFeedbacks({
                ...feedbacks,
                [submission.id]: e.target.value,
              })
            }
            style={styles.textarea}
          />

          <button
            style={styles.button}
            onClick={() => saveFeedback(submission.id)}
          >
            Save Feedback
          </button>

          {submission.feedback && (
            <p>
              <strong>Saved Feedback:</strong> {submission.feedback}
            </p>
          )}
        </div>
      ))}
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  },

  answerBox: {
    backgroundColor: "#f5f5f5",
    padding: "12px",
    marginTop: "10px",
    marginBottom: "15px",
    borderRadius: "8px",
  },

  textarea: {
    width: "100%",
    minHeight: "100px",
    padding: "10px",
  },

  button: {
    marginTop: "10px",
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};
