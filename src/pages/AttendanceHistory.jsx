import { useEffect, useState } from "react";
import { db } from "../firebase";
import { collection, getDocs } from "firebase/firestore";

export default function AttendanceHistory() {
  const [records, setRecords] = useState([]);

  useEffect(() => {

    const filteredData = data.filter(
      (record) =>
        record.studentId === userData.studentId
    );
    
    setAttendance(filteredData);
    const fetchAttendance = async () => {
      const snapshot = await getDocs(collection(db, "attendance"));

      const data = snapshot.docs.map((doc) => ({
        id: doc.id,
        ...doc.data(),
      }));

      setRecords(data);
    };

    fetchAttendance();
  }, []);

  return (
    <div style={{ padding: "20px" }}>
      <h1>Attendance History</h1>

      <table border="1" cellPadding="10">
        <thead>
          <tr>
            <th>Name</th>
            <th>Status</th>
            <th>Date</th>
          </tr>
        </thead>

        <tbody>
          {records.map((record) => (
            <tr key={record.id}>
              <td>{record.studentName}</td>
              <td>{record.status}</td>
              <td>{record.date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
