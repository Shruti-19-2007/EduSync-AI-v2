import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function ParentDashboard({ userData }) {
  const [student, setStudent] = useState(null);
  const [submissions, setSubmissions] = useState([]);
  const [meetings, setMeetings] = useState([]);

  useEffect(() => {
    if (userData) {
      fetchStudent();
      fetchSubmissions();
      fetchMeetings();
    }
  }, [userData]);

  const fetchStudent = async () => {
    try {
      const snapshot = await getDocs(collection(db, "users"));

      const students = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      const foundStudent = students.find(
        (s) => s.parentId === userData.parentId
      );

      setStudent(foundStudent);
    } catch (error) {
      console.log(error);
    }
  };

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

  const fetchMeetings = async () => {
    try {
      const snapshot = await getDocs(collection(db, "ptmMeetings"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setMeetings(data);
    } catch (error) {
      console.log(error);
    }
  };

  return (
    <div style={styles.container}>
      <h1>Parent Dashboard</h1>

      {/* Student Information */}
      <div style={styles.card}>
        <h2>Student Information</h2>

        {student ? (
          <>
            <p>
              <strong>Name:</strong> {student.name}
            </p>

            <p>
              <strong>Student ID:</strong> {student.studentId}
            </p>

            <p>
              <strong>Class:</strong> {student.class}
            </p>
          </>
        ) : (
          <p>No Student Found</p>
        )}
      </div>

      {/* Homework Status */}
      <div style={styles.card}>
        <h2>Homework Submissions</h2>

        {submissions.length === 0 ? (
          <p>No Homework Submitted</p>
        ) : (
          submissions.map((submission) => (
            <div key={submission.id}>
              <p>
                <strong>{submission.homeworkTitle}</strong>
              </p>

              <p>Status: {submission.status}</p>

              <p>Submitted: {submission.submittedAt}</p>

              <hr />
            </div>
          ))
        )}
      </div>

      {/* PTM */}
      <div style={styles.card}>
        <h2>Upcoming PTM Meetings</h2>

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

              <a
                href={meeting.meetingLink}
                target="_blank"
                rel="noreferrer"
              >
                <button style={styles.button}>
                  Join Meeting
                </button>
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
    borderRadius: "12px",
    boxShadow: "0 3px 10px rgba(0,0,0,0.1)",
  },

  button: {
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    padding: "10px 16px",
    borderRadius: "6px",
    cursor: "pointer",
  },
};