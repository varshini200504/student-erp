import { Outlet } from "react-router-dom";
import Sidebar from "../components/common/Sidebar";

export default function AdminLayout() {
  return (
    <div style={{ display: "flex", height: "100vh" }}>
      <Sidebar />

      <main
        style={{
          flex: 1,
          padding: "20px",
          background: "#f8fafc",
          overflowY: "auto",
        }}
      >
        <Outlet />
      </main>
    </div>
  );
}
