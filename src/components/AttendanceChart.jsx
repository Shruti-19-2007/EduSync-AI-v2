import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function AttendanceChart({ present = 0, absent = 0 }) {
  const data = [
    { name: "Present", value: present },
    { name: "Absent", value: absent },
  ];

  return (
    <div
      style={{
        backgroundColor: "white",
        padding: "20px",
        borderRadius: "10px",
        marginTop: "20px",
        boxShadow: "0 2px 10px rgba(0,0,0,0.1)",
        display: "flex",
        flexDirection: "column",
        alignItems: "center",
      }}
    >
      <h2>Attendance Analytics</h2>

      <PieChart width={450} height={300}>
        <Pie
          data={data}
          dataKey="value"
          cx="50%"
          cy="50%"
          outerRadius={100}
          label
        >
          <Cell fill="#4CAF50" />
          <Cell fill="#F44336" />
        </Pie>

        <Tooltip />
        <Legend />
      </PieChart>
    </div>
  );
}
