import { useState } from "react";
import { db } from "../firebase";
import { collection, addDoc, getDocs } from "firebase/firestore";
import { useEffect } from "react";

export default function PTMScheduler() {
  const [parentName, setParentName] = useState("");

  const [date, setDate] = useState("");

  const [time, setTime] = useState("");

  const [student, setStudent] = useState("");

  const [meetingLink, setMeetingLink] = useState("");

  const [meetings, setMeetings] = useState([]);

  const bookMeeting = async () => {
    if (!parentName || !student || !date || !time || !meetingLink) {
      alert("Please fill all fields");
      return;
    }

    try {
      await addDoc(collection(db, "ptmMeetings"), {
        parent: parentName,
        student,
        date,
        time,
        meetingLink,
      });

      fetchMeetings();

      setParentName("");
      setStudent("");
      setDate("");
      setTime("");
      setMeetingLink("");
    } catch (error) {
      console.log(error);
    }
  };

  const fetchMeetings = async () => {
    const snapshot = await getDocs(collection(db, "ptmMeetings"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setMeetings(data);
  };

  useEffect(() => {
    fetchMeetings();
  }, []);

  return (
    <div style={styles.container}>
      <h1>PTM Scheduling System</h1>

      {/* Form */}
      <div style={styles.formContainer}>
        <input
          type="text"
          placeholder="Parent Name"
          value={parentName}
          onChange={(e) => setParentName(e.target.value)}
          style={styles.input}
        />

        <input
          type="date"
          value={date}
          onChange={(e) => setDate(e.target.value)}
          style={styles.input}
        />

        <input
          type="time"
          value={time}
          onChange={(e) => setTime(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Student Name"
          value={student}
          onChange={(e) => setStudent(e.target.value)}
          style={styles.input}
        />

        <input
          placeholder="Google Meet Link"
          value={meetingLink}
          onChange={(e) => setMeetingLink(e.target.value)}
          style={styles.input}
        />

        <button style={styles.button} onClick={bookMeeting}>
          Book PTM
        </button>
      </div>

      {/* Meetings Table */}
      <table style={styles.table}>
        <thead>
          <tr>
            <th style={styles.th}>ID</th>

            <th style={styles.th}>Parent Name</th>

            <th style={styles.th}>Student Name</th>

            <th style={styles.th}>Date</th>

            <th style={styles.th}>Meeting Link</th>

            <th style={styles.th}>Time</th>
          </tr>
        </thead>

        <tbody>
          {meetings.map((meeting) => (
            <tr key={meeting.id}>
              <td style={styles.td}>{meeting.id}</td>

              <td style={styles.td}>{meeting.parent}</td>

              <td style={styles.td}>{meeting.student}</td>

              <td style={styles.td}>{meeting.date}</td>

              <td style={styles.td}>{meeting.meetingLink}</td>

              <td style={styles.td}>{meeting.time}</td>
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

  formContainer: {
    display: "flex",
    gap: "10px",
    marginTop: "20px",
    marginBottom: "30px",
    flexWrap: "wrap",
  },

  input: {
    padding: "10px",
    borderRadius: "5px",
    border: "1px solid #ccc",
  },

  button: {
    padding: "10px 15px",
    backgroundColor: "#1565c0",
    color: "white",
    border: "none",
    borderRadius: "5px",
    cursor: "pointer",
  },

  table: {
    width: "100%",
    borderCollapse: "collapse",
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
