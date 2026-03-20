import { useEffect, useState } from "react";
import {
  getStudentReport,
  getAttendanceReport,
  getFeesReport,
} from "../../api/reports.api";
import "./styles/students.css";

export default function Reports() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState([]);
  const [fees, setFees] = useState(null);

  useEffect(() => {
    load();
  }, []);

  const load = async () => {
    setStudents((await getStudentReport()).data.data);
    setAttendance((await getAttendanceReport()).data.data);
    setFees((await getFeesReport()).data.data[0]);
  };

  return (
    <div>
      <h1>Reports</h1>

      {/* STUDENT REPORT */}
      <h3>Student Strength</h3>
      <table className="students-table">
        <thead>
          <tr>
            <th>Class</th>
            <th>Total Students</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s, i) => (
            <tr key={i}>
              <td>{s.name}-{s.section}</td>
              <td>{s.total_students}</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* ATTENDANCE REPORT */}
      <h3>Attendance Summary</h3>
      <table className="students-table">
        <thead>
          <tr>
            <th>Class</th>
            <th>Attendance %</th>
          </tr>
        </thead>
        <tbody>
          {attendance.map((a, i) => (
            <tr key={i}>
              <td>{a.name}-{a.section}</td>
              <td>{a.attendance_percentage || 0}%</td>
            </tr>
          ))}
        </tbody>
      </table>

      {/* FEES REPORT */}
      {fees && (
        <>
          <h3>Fees Summary</h3>
          <table className="students-table">
            <thead>
              <tr>
                <th>Total Students</th>
                <th>Paid</th>
                <th>Pending</th>
              </tr>
            </thead>
            <tbody>
              <tr>
                <td>{fees.total_students}</td>
                <td>{fees.paid}</td>
                <td>{fees.pending}</td>
              </tr>
            </tbody>
          </table>
        </>
      )}
    </div>
  );
}
