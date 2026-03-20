import { useEffect, useState } from "react";
import { getStudentsByClass, markAttendance } from "../../api/attendance.api";
import { getClasses } from "../../api/classes.api";
import "./styles/attendance.css"; // new CSS file

export default function Attendance() {
  const [classes, setClasses] = useState([]);
  const [classId, setClassId] = useState("");
  const [date, setDate] = useState("");
  const [students, setStudents] = useState([]);

  useEffect(() => {
    getClasses().then((res) => setClasses(res.data.data));
  }, []);

  const loadStudents = async (id) => {
    if (!date) {
      alert("Select date first");
      return;
    }

    const res = await getStudentsByClass(id);
    setStudents(
      res.data.data.map((s) => ({
        ...s,
        status: "PRESENT",
      }))
    );
  };

  const saveAttendance = async () => {
    await markAttendance({
      date,
      records: students.map((s) => ({
        student_id: s.student_id,
        status: s.status,
      })),
    });

    alert("Attendance saved");
  };

  return (
    <div>
      <h1>Attendance</h1>

      <div className="form-row">
        <input
          type="date"
          value={date}
          onChange={(e) => {
            setDate(e.target.value);
            setStudents([]);
            setClassId("");
          }}
        />

        <select
          value={classId}
          disabled={!date}
          onChange={(e) => {
            setClassId(e.target.value);
            loadStudents(e.target.value);
          }}
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}-{c.section}
            </option>
          ))}
        </select>
      </div>

      {students.length > 0 && (
        <>
          <table className="students-table">
            <thead>
              <tr>
                <th>#</th>
                <th>Student Name</th>
                <th>Status</th>
              </tr>
            </thead>
            <tbody>
              {students.map((s, i) => (
                <tr key={s.student_id}>
                  <td>{i + 1}</td>
                  <td>{s.name}</td>
                  <td>
                    <select
                      value={s.status}
                      onChange={(e) =>
                        setStudents(
                          students.map((st, idx) =>
                            idx === i ? { ...st, status: e.target.value } : st
                          )
                        )
                      }
                    >
                      <option value="PRESENT">Present</option>
                      <option value="ABSENT">Absent</option>
                    </select>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>

          <button
            className="add-btn"
            onClick={() => {
              console.log("SAVE BUTTON CLICKED");
              saveAttendance();
            }}
          >
            Save Attendance
          </button>
        </>
      )}
    </div>
  );
}