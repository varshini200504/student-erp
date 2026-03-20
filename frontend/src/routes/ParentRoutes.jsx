import { Routes, Route } from "react-router-dom";

import Dashboard from "../pages/parent/Dashboard";
import Profile from "../pages/parent/Profile";
import Children from "../pages/parent/Children";
import Attendance from "../pages/parent/Attendance";
import Results from "../pages/parent/Results";
import Assignments from "../pages/parent/Assignments";
import Fees from "../pages/parent/Fees";
import Notices from "../pages/parent/Notices";
import Messages from "../pages/parent/Messages";

export default function ParentRoutes() {
  return (
    <Routes>
      <Route path="dashboard" element={<Dashboard />} />
      <Route path="profile" element={<Profile />} />
      <Route path="children" element={<Children />} />
      <Route path="attendance" element={<Attendance />} />
      <Route path="results" element={<Results />} />
      <Route path="assignments" element={<Assignments />} />
      <Route path="fees" element={<Fees />} />
      <Route path="notices" element={<Notices />} />
      <Route path="messages" element={<Messages />} />
    </Routes>
  );
}
