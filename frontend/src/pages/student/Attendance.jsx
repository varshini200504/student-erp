import { useEffect, useState } from "react";
import { getStudentAttendance } from "../../api/student/attendance.api";
import "./styles/student.css";

export default function StudentAttendance() {
  const [attendance, setAttendance] = useState([]);
  const studentId = 5;

  useEffect(() => {
    loadAttendance();
  }, []);

  const loadAttendance = async () => {
    const res = await getStudentAttendance(studentId);
    setAttendance(res.data.data);
  };

  return (
    <div className="attendance-container">
      <h1 className="attendance-title">My Attendance</h1>

      <table className="attendance-table">
        <thead>
          <tr>
            <th>Admission No</th>
            <th>Roll No</th>
            <th>Date</th>
            <th>Status</th>
          </tr>
        </thead>

        <tbody>
          {attendance.map((a, i) => (
            <tr key={i}>
              <td>{a.admission_no}</td>
              <td>{a.roll_no}</td>
              <td>{a.date}</td>
              <td
                className={
                  a.status === "PRESENT" ? "status present" : "status absent"
                }
              >
                {a.status}
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}