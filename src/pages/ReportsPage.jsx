export default function ReportsPage() {
  return (
    <div>
      <h1>Reports Dashboard</h1>

      <p>Attendance Reports</p>
      <p>Student Performance Reports</p>
      <p>Monthly Analytics</p>
      <AttendanceChart present={presentStudents} absent={absentStudents} />
    </div>
  );
}
