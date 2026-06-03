import { BrowserRouter, Routes, Route } from "react-router-dom";

import Sidebar from "./components/Sidebar";

import AttendancePage from "./pages/AttendancePage";
import StudentDashboard from "./pages/StudentDashboard";
import ParentDashboard from "./pages/ParentDashboard";
import ReportsPage from "./pages/ReportsPage";

export default function App() {
  return (
    <BrowserRouter>
      <div style={{ display: "flex" }}>
        <Sidebar />

        <div
          style={{
            flex: 1,
            padding: "30px",
            backgroundColor: "#f5f7fb",
            minHeight: "100vh",
          }}
        >
          <Routes>
            <Route path="/" element={<LoginPage />} />

            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/attendance" element={<AttendancePage />} />
            <Route path="/attendance-history" element={<AttendanceHistory />} />

            <Route path="/student" element={<StudentDashboard />} />
            <Route path="/parent" element={<ParentDashboard />} />

            <Route path="/notifications" element={<NotificationsPage />} />

            <Route path="/homework" element={<HomeworkPage />} />

            <Route path="/ptm" element={<PTMPage />} />
            <Route path="/ptm-scheduler" element={<PTMScheduler />} />

            <Route path="/reports" element={<ReportsPage />} />
          </Routes>
        </div>
      </div>
    </BrowserRouter>
  );
}
