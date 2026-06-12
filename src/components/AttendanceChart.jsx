import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function AttendanceChart({ present, absent }) {
  const data = [
    { name: "Present", value: present },
    { name: "Absent", value: absent },
  ];

  return (
    <div
      style={{
        background: "white",
        padding: "20px",
        marginTop: "20px",
        borderRadius: "10px",
      }}
    >
      <h2>Attendance Analytics</h2>

      <PieChart width={400} height={300}>
        <Pie
          data={data}
          cx="50%"
          cy="50%"
          outerRadius={100}
          dataKey="value"
          label
        >
          <Cell fill="#4caf50" />
          <Cell fill="#f44336" />
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
