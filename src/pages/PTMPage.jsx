import { useEffect, useState } from "react";
import { db } from "../firebase";

import { collection, getDocs } from "firebase/firestore";

export default function PTMPage() {
  const [meetings, setMeetings] = useState([]);

  useEffect(() => {
    fetchMeetings();
  }, []);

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

    const filteredMeetings = data.filter(
      (meeting) =>
        meeting.studentId === userData.studentId
    );
    
    setMeetings(filteredMeetings);
  };

  return (
    <div style={styles.container}>
      <h1 style={styles.heading}>Parent Teacher Meetings</h1>

      {meetings.length === 0 ? (
        <p>No PTM Scheduled</p>
      ) : (
        meetings.map((meeting) => (
          <div key={meeting.id} style={styles.card}>
            <h3>{meeting.student}</h3>

            <p>
              <strong>Parent:</strong> {meeting.parent}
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
              style={styles.link}
            >
              Join PTM Meeting
            </a>
          </div>
        ))
      )}
    </div>
  );
}

const styles = {
  container: {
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

  link: {
    display: "inline-block",
    marginTop: "12px",
    textDecoration: "none",
    backgroundColor: "#1565c0",
    color: "white",
    padding: "10px 15px",
    borderRadius: "8px",
    fontWeight: "bold",
  },
};
