import { useState } from "react";

import LoginPage from "./pages/LoginPage";

import AttendancePage from "./pages/AttendancePage";

import ParentDashboard from "./pages/ParentDashboard";

export default function App() {
  const [currentPage, setCurrentPage] = useState("login");

  const [userRole, setUserRole] = useState("");

  return (
    <div>
      {currentPage === "login" && (
        <LoginPage setCurrentPage={setCurrentPage} setUserRole={setUserRole} />
      )}

      {currentPage === "teacher" && <AttendancePage />}

      {currentPage === "parent" && <ParentDashboard />}
    </div>
  );
}
