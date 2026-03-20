import { Routes, Route } from "react-router-dom";

import StudentDashboard from "../pages/student/Dashboard";
import StudentProfile from "../pages/student/Profile";
import StudentAttendance from "../pages/student/Attendance";
import StudentResults from "../pages/student/Results";
import StudentAssignments from "../pages/student/Assignments";
import StudentFees from "../pages/student/Fees";
import StudentNotices from "../pages/student/Notices";

export default function StudentRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="profile" element={<Profile />} />
      <Route path="attendance" element={<Attendance />} />
      <Route path="results" element={<Results />} />
      <Route path="assignments" element={<Assignments />} />
      <Route path="fees" element={<Fees />} />
      <Route path="notices" element={<Notices />} />

    </Routes>
  );
}
