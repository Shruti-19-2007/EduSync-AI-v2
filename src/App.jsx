import { useState } from "react";

import LoginPage from "./pages/LoginPage";
import AttendancePage from "./pages/AttendancePage";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";

export default function App() {
  const [page, setPage] = useState("login");

  return (
    <>
      {page === "login" && <LoginPage setPage={setPage} />}

      {page === "attendance" && <AttendancePage />}

      {page === "student" && <StudentDashboard />}

      {page === "parent" && <ParentDashboard />}
    </>
  );
}
