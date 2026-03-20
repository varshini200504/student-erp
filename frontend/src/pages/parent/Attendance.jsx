import { useEffect, useState } from "react";
import { getParentAttendance } from "../../api/parent/attendance.api";
import "./styles/parents.css"; // Import the CSS file

export default function ParentAttendance() {
  const [records, setRecords] = useState([]);

  useEffect(() => {
    // TEMP hardcoded parent_id
    getParentAttendance(5).then((res) => {
      setRecords(res.data.data || []);
    });
  }, []);

  return (
    <div className="parent-attendance">
      <h1>Attendance</h1>

      {records.length === 0 ? (
        <p>No attendance records found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Date</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {records.map((r, i) => (
              <tr key={i}>
                <td>{r.roll_no}</td>
                <td>{new Date(r.date).toLocaleDateString()}</td>
                <td>{r.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}