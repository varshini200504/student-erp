import { BrowserRouter, Routes, Route } from "react-router-dom";
import Home from "../pages/Home";
import Login from "../pages/auth/Login";

import ProtectedRoute from "../components/protected/ProtectedRoute";

/* LAYOUTS */
import AdminLayout from "../layouts/AdminLayout";
import FacultyLayout from "../layouts/FacultyLayout";
import StudentLayout from "../layouts/StudentLayout";
import ParentLayout from "../layouts/ParentLayout";

/* ADMIN PAGES */
import Dashboard from "../pages/admin/Dashboard";
import Students from "../pages/admin/Students";
import Teachers from "../pages/admin/Teachers";
import Parents from "../pages/admin/Parents";
import Classes from "../pages/admin/Classes";
import Subjects from "../pages/admin/Subjects";
import Attendance from "../pages/admin/Attendance";
import Exams from "../pages/admin/Exams";
import Fees from "../pages/admin/Fees";
import Payroll from "../pages/admin/Payroll";
import Notices from "../pages/admin/Notices";
import Reports from "../pages/admin/Reports";

/* FACULTY PAGES */
import FacultyDashboard from "../pages/faculty/Dashboard";
import FacultyClasses from "../pages/faculty/Classes";
import FacultyAttendance from "../pages/faculty/Attendance";
import FacultyAssignments from "../pages/faculty/Assignments";
import FacultyExams from "../pages/faculty/Exams";
import FacultyNotices from "../pages/faculty/Notices";
import FacultyPerformance from "../pages/faculty/Performance";

/* STUDENT PAGES */
import StudentDashboard from "../pages/student/Dashboard";
import StudentProfile from "../pages/student/Profile";
import StudentAttendance from "../pages/student/Attendance";
import StudentResults from "../pages/student/Results";
import StudentAssignments from "../pages/student/Assignments";
import StudentFees from "../pages/student/Fees";
import StudentNotices from "../pages/student/Notices";

/* PARENT PAGES */
import ParentDashboard from "../pages/parent/Dashboard";
import ParentProfile from "../pages/parent/Profile";
import ParentChildren from "../pages/parent/Children";
import ParentAttendance from "../pages/parent/Attendance";
import ParentResults from "../pages/parent/Results";
import ParentAssignments from "../pages/parent/Assignments";
import ParentFees from "../pages/parent/Fees";
import ParentNotices from "../pages/parent/Notices";
import ParentMessages from "../pages/parent/Messages";

export default function AppRoutes() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/login/:role" element={<Login />} />

        {/* ADMIN */}
        <Route element={<ProtectedRoute role="ADMIN" />}>
          <Route element={<AdminLayout />}>
            <Route path="/dashboard" element={<Dashboard />} />
            <Route path="/students" element={<Students />} />
            <Route path="/teachers" element={<Teachers />} />
            <Route path="/parents" element={<Parents />} />
            <Route path="/classes" element={<Classes />} />
            <Route path="/subjects" element={<Subjects />} />
            <Route path="/attendance" element={<Attendance />} />
            <Route path="/exams" element={<Exams />} />
            <Route path="/fees" element={<Fees />} />
            <Route path="/payroll" element={<Payroll />} />
            <Route path="/notices" element={<Notices />} />
            <Route path="/reports" element={<Reports />} />
          </Route>
        </Route>

        {/* FACULTY */}
        <Route element={<ProtectedRoute role="FACULTY" />}>
          <Route path="/faculty" element={<FacultyLayout />}>
            <Route index element={<FacultyDashboard />} />
            <Route path="dashboard" element={<FacultyDashboard />} />
            <Route path="classes" element={<FacultyClasses />} />
            <Route path="attendance" element={<FacultyAttendance />} />
            <Route path="assignments" element={<FacultyAssignments />} />
            <Route path="exams" element={<FacultyExams />} />
            <Route path="notices" element={<FacultyNotices />} />
            <Route path="performance" element={<FacultyPerformance />} />
          </Route>
        </Route>

        {/* STUDENT */}
        <Route element={<ProtectedRoute role="STUDENT" />}>
          <Route path="/student" element={<StudentLayout />}>
            <Route index element={<StudentDashboard />} />
            <Route path="dashboard" element={<StudentDashboard />} />
            <Route path="profile" element={<StudentProfile />} />
            <Route path="attendance" element={<StudentAttendance />} />
            <Route path="results" element={<StudentResults />} />
            <Route path="assignments" element={<StudentAssignments />} />
            <Route path="fees" element={<StudentFees />} />
            <Route path="notices" element={<StudentNotices />} />
          </Route>
        </Route>

        {/* PARENT */}
        <Route element={<ProtectedRoute role="PARENT" />}>
          <Route path="/parent" element={<ParentLayout />}>
            <Route index element={<ParentDashboard />} />
            <Route path="dashboard" element={<ParentDashboard />} />
            <Route path="profile" element={<ParentProfile />} />
            <Route path="children" element={<ParentChildren />} />
            <Route path="attendance" element={<ParentAttendance />} />
            <Route path="results" element={<ParentResults />} />
            <Route path="assignments" element={<ParentAssignments />} />
            <Route path="fees" element={<ParentFees />} />
            <Route path="notices" element={<ParentNotices />} />
            <Route path="messages" element={<ParentMessages />} />
          </Route>
        </Route>
      </Routes>
    </BrowserRouter>
  );
}
