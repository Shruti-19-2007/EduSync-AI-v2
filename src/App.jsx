import { useState } from "react";

import Sidebar from "./components/Sidebar";

import LoginPage from "./pages/LoginPage";
import AttendancePage from "./pages/AttendancePage";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import ReportsPage from "./pages/ReportsPage";
import HomeworkPage from "./pages/HomeworkPage";
import AttendanceHistory from "./pages/AttendanceHistory";
import PTMPage from "./pages/PTMPage";
import PTMScheduler from "./pages/PTMScheduler";
import NotificationsPage from "./pages/NotificationsPage";
import HomeworkManagement from "./pages/HomeworkManagement";
import StudentSubmissions from "./pages/StudentSubmissions";

export default function App() {
  const [page, setPage] = useState("login");
  const [role, setRole] = useState("");
  const [userData, setUserData] = useState(null);

  console.log("Current Page:", page);
  console.log("Current Role:", role);

  return (
    <div style={{ display: "flex" }}>
      {page !== "login" && <Sidebar setPage={setPage} role={role} />}

      <div style={{ flex: 1 }}>
        {page === "login" && <LoginPage setPage={setPage} setRole={setRole} />}

        {page === "attendance" && <AttendancePage />}

        {page === "student" && <StudentDashboard />}

        {page === "parent" && <ParentDashboard />}

        {page === "reports" && <ReportsPage />}

        {page === "homework" && <HomeworkPage />}

        {page === "history" && <AttendanceHistory />}

        {page === "ptm" && <PTMPage />}

        {page === "ptmscheduler" && <PTMScheduler />}

        {page === "notifications" && <NotificationsPage />}

        {page === "homeworkmanagement" && <HomeworkManagement />}

        {page === "submissions" && <StudentSubmissions />}
      </div>
    </div>
  );
}
