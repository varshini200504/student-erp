import { useEffect, useState } from "react";
import { getStudentDashboard } from "../../api/student/dashboard.api";
import "./styles/student.css";

export default function StudentDashboard() {
  const [data, setData] = useState(null);

  // dummy student id for now
  const student_id = 5;

  useEffect(() => {
    loadDashboard();
  }, []);

  const loadDashboard = async () => {
    const res = await getStudentDashboard(student_id);
    setData(res.data.data);
  };

  if (!data) return <p className="loading-text">Loading...</p>;

  return (
    <div className="dashboard-container">
      <h1 className="dashboard-title">Student Dashboard</h1>

      {/* ATTENDANCE */}
      <section className="dashboard-section">
        <h3 className="section-title">Attendance</h3>
        <p>Total Days: {data.attendance.total_days}</p>
        <p>Present: {data.attendance.present_days}</p>
        <p>Percentage: {data.attendance.percentage}%</p>
      </section>

      <hr />

      {/* ASSIGNMENTS */}
      <section className="dashboard-section">
        <h3 className="section-title">Upcoming Assignments</h3>
        <ul className="list">
          {data.assignments.map((a) => (
            <li key={a.id} className="list-item">
              <b>{a.title}</b> ({a.subject}) – {a.due_date}
            </li>
          ))}
        </ul>
      </section>

      <hr />

      {/* NOTICES */}
      <section className="dashboard-section">
        <h3 className="section-title">Notices</h3>
        <ul className="list">
          {data.notices.map((n) => (
            <li key={n.id} className="list-item">
              <b>{n.title}</b> – {n.message}
            </li>
          ))}
        </ul>
      </section>
    </div>
  );
}