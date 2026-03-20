import { NavLink } from "react-router-dom";

/* 🔵 ADMIN MENU */
const adminMenu = [
  { name: "Dashboard", path: "/dashboard" },
  { name: "Students", path: "/students" },
  { name: "Teachers", path: "/teachers" },
  { name: "Parents", path: "/parents" },
  { name: "Classes", path: "/classes" },
  { name: "Subjects", path: "/subjects" },
  { name: "Attendance", path: "/attendance" },
  { name: "Exams", path: "/exams" },
  { name: "Fees", path: "/fees" },
  { name: "Payroll", path: "/payroll" },
  { name: "Notices", path: "/notices" },
  { name: "Reports", path: "/reports" },
];

/* 🟢 FACULTY MENU */
const facultyMenu = [
  { name: "Dashboard", path: "/faculty/dashboard" },
  { name: "Classes", path: "/faculty/classes" },
  { name: "Attendance", path: "/faculty/attendance" },
  { name: "Assignments", path: "/faculty/assignments" },
  { name: "Exams", path: "/faculty/exams" },
  { name: "Notices", path: "/faculty/notices" },
  { name: "Performance", path: "/faculty/performance" },
];

/* 🟣 STUDENT MENU */
const studentMenu = [
  { name: "Dashboard", path: "/student/dashboard" },
  { name: "Profile", path: "/student/profile" },
  { name: "Attendance", path: "/student/attendance" },
  { name: "Results", path: "/student/results" },
  { name: "Assignments", path: "/student/assignments" }, // ✅ fixed
  { name: "Fees", path: "/student/fees" },
  { name: "Notices", path: "/student/notices" },
];

const parentMenu = [
  { name: "Dashboard", path: "/parent/dashboard" },
  { name: "Profile", path: "/parent/profile" },
  { name: "Children", path: "/parent/children" },
  { name: "Attendance", path: "/parent/attendance" },
  { name: "Results", path: "/parent/results" },
  { name: "Assignments", path: "/parent/assignments" },
  { name: "Fees", path: "/parent/fees" },
  { name: "Notices", path: "/parent/notices" },
];

export default function Sidebar({ role }) {
  const userRole = role || localStorage.getItem("role") || "admin";

  let menuItems = adminMenu;

  if (userRole === "faculty") menuItems = facultyMenu;
  if (userRole === "student") menuItems = studentMenu;
  if (userRole === "parent") menuItems = parentMenu;

  return (
    <aside
      style={{
        width: "240px",
        background: "#0f172a",
        color: "#fff",
        padding: "20px 10px",
      }}
    >
      <h2 style={{ textAlign: "center", marginBottom: "20px" }}>
        Student ERP
      </h2>

      <nav>
        {menuItems.map((item) => (
          <NavLink
            key={item.name}
            to={item.path}
            style={({ isActive }) => ({
              display: "block",
              padding: "10px 15px",
              marginBottom: "8px",
              borderRadius: "6px",
              textDecoration: "none",
              color: "#fff",
              background: isActive ? "#1d4ed8" : "transparent",
            })}
          >
            {item.name}
          </NavLink>
        ))}
      </nav>
    </aside>
  );
}
