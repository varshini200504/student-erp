import { Routes, Route } from "react-router-dom";

import FacultyDashboard from "../pages/faculty/Dashboard";
import FacultyClasses from "../pages/faculty/Classes";
import FacultyAttendance from "../pages/faculty/Attendance";
import FacultyAssignments from "../pages/faculty/Assignments"; // ✅ ADD THIS
import FacultyExams from "../pages/faculty/Exams";
import FacultyNotices from "../pages/faculty/Notices";
import FacultyPerformance from "../pages/faculty/Performance";

export default function FacultyRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<FacultyDashboard />} />
      <Route path="classes" element={<FacultyClasses />} />
      <Route path="attendance" element={<FacultyAttendance />} />
      <Route path="assignments" element={<FacultyAssignments />} /> 
      <Route path="exams" element={<FacultyExams />} />
      <Route path="notices" element={<FacultyNotices />} />
      <Route path="performance" element={<FacultyPerformance />} />

    </Routes>
  );
}
