import { useEffect, useState } from "react";
import {
  getFacultyStudents,
  submitAttendance,
} from "../../api/faculty/attendance.api";
import "./styles/faculty.css"; // new CSS file

export default function FacultyAttendance() {
  const [students, setStudents] = useState([]);
  const [attendance, setAttendance] = useState({});

  useEffect(() => {
    loadStudents();
  }, []);

  const loadStudents = async () => {
    const res = await getFacultyStudents();
    setStudents(res.data.data);
  };

  const toggle = (id, status) => {
    setAttendance({ ...attendance, [id]: status });
  };

  const submit = async () => {
    const today = new Date().toISOString().split("T")[0];

    const payload = Object.entries(attendance).map(
      ([student_id, status]) => ({
        student_id,
        status,
        date: today,
      })
    );

    await submitAttendance(payload);
    alert("Attendance marked ✅");
  };

  return (
    <div>
      <h1>Mark Attendance</h1>

      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Present</th>
            <th>Absent</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>
                {s.class_name}-{s.section}
              </td>
              <td>
                <input
                  type="radio"
                  name={s.id}
                  onChange={() => toggle(s.id, "PRESENT")}
                />
              </td>
              <td>
                <input
                  type="radio"
                  name={s.id}
                  onChange={() => toggle(s.id, "ABSENT")}
                />
              </td>
            </tr>
          ))}
        </tbody>
      </table>

      <button className="add-btn submit-btn" onClick={submit}>
        Submit Attendance
      </button>
    </div>
  );
}