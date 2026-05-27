export default function AttendancePage() {
  const students = [
    { id: 1, name: "Rahul Sharma", status: "Present" },
    { id: 2, name: "Priya Patel", status: "Absent" },
    { id: 3, name: "Aman Verma", status: "Present" },
    { id: 4, name: "Sneha Joshi", status: "Present" },
  ];

  return (
    <div style={styles.container}>
      <h1>Attendance Management</h1>

      <table style={styles.table}>
        <thead>
          <tr>
            <th>ID</th>
            <th>Student Name</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {students.map((student) => (
            <tr key={student.id}>
              <td>{student.id}</td>

              <td>{student.name}</td>

              <td
                style={{
                  color: student.status === "Present" ? "green" : "red",
                }}
              >
                {student.status}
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
};
