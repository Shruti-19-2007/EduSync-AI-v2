import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function StudentSubmissions() {
  console.log("Student Submissions Loaded");

  const [submissions, setSubmissions] = useState([]);

  useEffect(() => {
    const fetchSubmissions = async () => {
      try {
        const snapshot = await getDocs(collection(db, "submissions"));

        const data = snapshot.docs.map((doc) => ({
          id: doc.id,
          ...doc.data(),
        }));

        console.log("Fetched Submissions:", data);

        setSubmissions(data);
      } catch (error) {
        console.log(error);
      }
    };

    fetchSubmissions();
  }, []);

  return (
    <div style={styles.container}>
      <h1>Student Submissions</h1>

      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>Student Name</th>
            <th style={styles.th}>Homework</th>
            <th style={styles.th}>Submission Date</th>
            <th style={styles.th}>Status</th>
            <th style={styles.th}>File</th>
          </tr>
        </thead>

        <tbody>
          {submissions.map((submission) => (
            <tr key={submission.id}>
              <td style={styles.td}>{submission.studentName}</td>

              <td style={styles.td}>{submission.homeworkId}</td>

              <td style={styles.td}>{submission.date}</td>

              <td style={styles.td}>Submitted</td>

              <td style={styles.td}>
                <a href={submission.fileUrl} target="_blank" rel="noreferrer">
                  View File
                </a>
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
    border: "1px solid #ccc",
    padding: "12px",
    backgroundColor: "#1565c0",
    color: "white",
  },

  td: {
    border: "1px solid #ccc",
    padding: "12px",
  },
};
