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
        {page === "login" && (
          <LoginPage
            setPage={setPage}
            setRole={setRole}
            setUserData={setUserData}
          />
        )}

        {page === "attendance" && <AttendancePage userData={userData} />}

        {page === "student" && <StudentDashboard userData={userData} />}

        {page === "parent" && <ParentDashboard userData={userData} />}

        {page === "reports" && <ReportsPage userData={userData} />}

        {page === "homework" && <HomeworkPage userData={userData} />}

        {page === "history" && <AttendanceHistory userData={userData} />}

        {page === "ptm" && <PTMPage userData={userData} />}

        {page === "ptmscheduler" && <PTMScheduler userData={userData} />}

        {page === "notifications" && <NotificationsPage userData={userData} />}

        {page === "homeworkmanagement" && <HomeworkManagement userData={userData} />}

        {page === "submissions" && <StudentSubmissions userData={userData} />}
      </div>
    </div>
  );
}
