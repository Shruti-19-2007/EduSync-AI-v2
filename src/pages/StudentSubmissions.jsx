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
    try {
      const snapshot = await getDocs(collection(db, "submissions"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setSubmissions(data);
    } catch (error) {
      console.log(error);
    }
  };

  const saveFeedback = async (submissionId) => {
    try {
      await updateDoc(doc(db, "submissions", submissionId), {
        feedback: feedbacks[submissionId] || "",
        reviewed: true,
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

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Student</th>
            <th style={styles.th}>Homework</th>
            <th style={styles.th}>Submitted On</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>File</th>
            <th style={styles.th}>Feedback</th>
            <th style={styles.th}>Action</th>
          </tr>
        </thead>

        <tbody>
          {submissions.map((submission) => (
            <tr key={submission.id}>
              <td style={styles.td}>{submission.studentName}</td>

              <td style={styles.td}>{submission.homeworkTitle}</td>

              <td style={styles.td}>{submission.submittedAt}</td>

              <td style={styles.td}>{submission.status}</td>

              <td style={styles.td}>
                <a href={submission.fileUrl} target="_blank" rel="noreferrer">
                  View File
                </a>
              </td>

              <td style={styles.td}>
                <input
                  type="text"
                  placeholder="Enter Feedback"
                  value={feedbacks[submission.id] ?? submission.feedback ?? ""}
                  onChange={(e) =>
                    setFeedbacks({
                      ...feedbacks,
                      [submission.id]: e.target.value,
                    })
                  }
                  style={styles.input}
                />
              </td>

              <td style={styles.td}>
                <button
                  style={styles.button}
                  onClick={() => saveFeedback(submission.id)}
                >
                  Save
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
    marginTop: "20px",
  },

  th: {
    backgroundColor: "#1565c0",
    color: "white",
    padding: "12px",
    border: "1px solid #ccc",
  },

  td: {
    padding: "12px",
    border: "1px solid #ccc",
  },

  input: {
    width: "180px",
    padding: "8px",
  },

  button: {
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    padding: "8px 12px",
    cursor: "pointer",
    borderRadius: "5px",
  },
};
