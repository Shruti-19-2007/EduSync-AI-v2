import { PieChart, Pie, Cell, Tooltip, Legend } from "recharts";

export default function AttendanceChart({ present, absent }) {
  const data = [
    {
      name: "Present",
      value: present,
    },

    {
      name: "Absent",
      value: absent,
    },
  ];

  const COLORS = ["#4caf50", "#f44336"];

  return (
    <div
      style={{
        marginTop: "40px",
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
          {data.map((entry, index) => (
            <Cell key={index} fill={COLORS[index]} />
          ))}
        </Pie>

        <Tooltip />

        <Legend />
      </PieChart>
    </div>
  );
}
