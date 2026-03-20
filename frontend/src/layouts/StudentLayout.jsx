import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";

export default function StudentLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar role="student" />
      <main style={{ flex: 1, padding: 20, background: "#f8fafc" }}>
        <Outlet />
      </main>
    </div>
  );
}
