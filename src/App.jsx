import { useState } from "react";

import Sidebar from "./components/Sidebar";

import LoginPage from "./pages/LoginPage";
import AttendancePage from "./pages/AttendancePage";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import ReportsPage from "./pages/ReportsPage";

export default function App() {
  const [page, setPage] = useState("login");
  const [role, setRole] = useState("");

  return (
    <div style={{ display: "flex" }}>
      {page !== "login" && <Sidebar setPage={setPage} role={role} />}

      <div style={{ flex: 1 }}>
        {page === "login" && <LoginPage setPage={setPage} setRole={setRole} />}

        {page === "attendance" && <AttendancePage />}

        {page === "student" && <StudentDashboard />}

        {page === "parent" && <ParentDashboard />}

        {page === "reports" && <ReportsPage />}
      </div>
    </div>
  );
}
