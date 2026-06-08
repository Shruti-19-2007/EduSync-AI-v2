import { useEffect, useState } from "react";

import { db } from "../firebase";

import { collection, getDocs } from "firebase/firestore";

export default function PTMPage() {
  const [meetings, setMeetings] = useState([]);

  useEffect(() => {
    fetchMeetings();
  }, []);

  const fetchMeetings = async () => {
    const snapshot = await getDocs(collection(db, "ptmMeetings"));

    const data = snapshot.docs.map((doc) => ({
      id: doc.id,
      ...doc.data(),
    }));

    setMeetings(data);
  };

  return (
    <div style={{ padding: "30px" }}>
      <h1>PTM Schedule</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Teacher</th>
            <th>Date</th>
            <th>Time</th>
            <th>Meeting</th>
          </tr>
        </thead>

        <tbody>
          {meetings.map((meeting) => (
            <tr key={meeting.id}>
              <td>{meeting.teacherName}</td>

              <td>{meeting.date}</td>

              <td>{meeting.time}</td>

              <td>
                <a href={meeting.meetingLink} target="_blank" rel="noreferrer">
                  Join
                </a>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
