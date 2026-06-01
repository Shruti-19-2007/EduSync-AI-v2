import { useState } from "react";
import Sidebar from "./components/Sidebar";
import StudentDashboard from "./pages/StudentDashboard";

export default function App() {
  const [page, setPage] = useState("student");

  return (
    <div style={{ display: "flex" }}>
      <Sidebar setPage={setPage} />

      <div
        style={{
          flex: 1,
          padding: "30px",
          backgroundColor: "#f5f7fb",
          minHeight: "100vh",
        }}
      >
        <StudentDashboard />
      </div>
    </div>
  );
}
