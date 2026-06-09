import { useEffect, useState } from "react";

import { db } from "../firebase";

import { collection, getDocs } from "firebase/firestore";

export default function ParentDashboard() {
  const [submissions, setSubmissions] = useState([]);
  const [meetings, setMeetings] = useState([]);

  useEffect(() => {
    fetchSubmissions();
    fetchMeetings();
  }, []);

  const fetchSubmissions = async () => {
    const snapshot = await getDocs(collection(db, "submissions"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setSubmissions(data);
  };

  const fetchMeetings = async () => {
    const snapshot = await getDocs(collection(db, "ptmMeetings"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setMeetings(data);
  };

  return (
    <div style={styles.container}>
      <h1>Parent Dashboard</h1>

      <div style={styles.card}>
        <h2>Student Information</h2>

        <p>
          <strong>Name:</strong> Rahul Sharma
        </p>

        <p>
          <strong>Attendance:</strong> 92%
        </p>
      </div>

      <div style={styles.card}>
        <h2>Homework Status</h2>

        {submissions.length === 0 ? (
          <p>No Homework Submitted</p>
        ) : (
          submissions.map((submission) => (
            <div key={submission.id}>
              <p>
                <strong>{submission.homeworkTitle}</strong>
              </p>

              <p>Status: {submission.status}</p>

              <hr />
            </div>
          ))
        )}
      </div>

      <div style={styles.card}>
        <h2>Upcoming PTM</h2>

        {meetings.length === 0 ? (
          <p>No PTM Scheduled</p>
        ) : (
          meetings.map((meeting) => (
            <div key={meeting.id}>
              <p>
                <strong>Parent:</strong> {meeting.parent}
              </p>

              <p>
                <strong>Student:</strong> {meeting.student}
              </p>

              <p>
                <strong>Date:</strong> {meeting.date}
              </p>

              <p>
                <strong>Time:</strong> {meeting.time}
              </p>

              <a href={meeting.meetingLink} target="_blank" rel="noreferrer">
                <button style={styles.button}>Join Meeting</button>
              </a>

              <hr />
            </div>
          ))
        )}
      </div>
    </div>
  );
}

const styles = {
  container: {
    padding: "30px",
    backgroundColor: "#f4f7fc",
    minHeight: "100vh",
  },

  card: {
    backgroundColor: "white",
    padding: "20px",
    marginBottom: "20px",
    borderRadius: "10px",
    boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
  },

  button: {
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    padding: "10px 15px",
    borderRadius: "5px",
    cursor: "pointer",
  },
};
