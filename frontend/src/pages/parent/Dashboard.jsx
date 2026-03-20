import { useEffect, useState } from "react";
import { getParentDashboard } from "../../api/parent/dashboard.api";
import "./styles/parents.css"; // Import the CSS file

export default function ParentDashboard() {
  const [data, setData] = useState(null);

  useEffect(() => {
    // TEMP hardcode – later from auth
    getParentDashboard(5).then((res) => {
      setData(res.data.data);
    });
  }, []);

  if (!data) return <p>Loading...</p>;

  return (
    <div className="parent-dashboard">
      <h1>Parent Dashboard</h1>

      <div className="info-section">
        <p><b>Children:</b> {data.children_count}</p>
        <p><b>Attendance:</b> {data.attendance_percentage}%</p>

        {data.latest_result && (
          <p>
            <b>Latest Result:</b> {data.latest_result.exam} –{" "}
            {data.latest_result.percentage}%
          </p>
        )}
      </div>
    </div>
  );
}