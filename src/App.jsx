import { useState } from "react";

import Sidebar from "./components/Sidebar";

import AttendancePage from "./pages/AttendancePage";

import StudentDashboard from "./pages/StudentDashboard";

import ParentDashboard from "./pages/ParentDashboard";

export default function App() {
  const [page, setPage] = useState("attendance");

  const renderPage = () => {
    switch (page) {
      case "student":
        return <StudentDashboard />;

      case "parent":
        return <ParentDashboard />;

      default:
        return <AttendancePage />;
    }
  };

  return (
    <div style={styles.container}>
      <Sidebar setPage={setPage} />

      <div style={styles.content}>{renderPage()}</div>
    </div>
  );
}

const styles = {
  container: {
    display: "flex",
  },

  content: {
    flex: 1,
    padding: "20px",
  },
};
