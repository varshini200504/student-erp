import { useEffect, useState } from "react";
import {
  getFacultyPerformance,
  addFacultyMarks,
} from "../../api/faculty/performance.api";
import "./styles/faculty.css";
import { getFacultyStudents } from "../../api/faculty/attendance.api";

export default function FacultyPerformance() {
  const [records, setRecords] = useState([]);
  const [form, setForm] = useState({
    student_id: "",
    exam_id: "",
    marks: "",
  });
  const [students, setStudents] = useState([]);


  useEffect(() => {
    loadPerformance();
  }, []);

  const loadPerformance = async () => {
    const res = await getFacultyPerformance();
    setRecords(res.data.data);
  };

  const submit = async (e) => {
    e.preventDefault();

    // 🔒 BASIC VALIDATION
    if (!form.student_id || !form.exam_id || form.marks === "") {
      alert("Fill all fields");
      return;
    }

    if (isNaN(form.marks) || Number(form.marks) < 0) {
      alert("Marks must be a valid number");
      return;
    }

    await addFacultyMarks({
      student_id: Number(form.student_id),
      exam_id: Number(form.exam_id),
      marks: Number(form.marks),
    });

    setForm({ student_id: "", exam_id: "", marks: "" });
    loadPerformance();
  };



const loadStudents = async () => {
  const res = await getFacultyStudents();
  setStudents(res.data.data);
};

useEffect(() => {
  loadPerformance();
  loadStudents();
}, []);


  return (
    <div>
      <h1>Performance</h1>

      {/* ADD MARKS */}
      <form className="form-col" onSubmit={submit}>
        <select
  value={form.student_id}
  onChange={(e) =>
    setForm({ ...form, student_id: e.target.value })
  }
>
  <option value="">Select Student</option>
  {students.map((s) => (
    <option key={s.id} value={s.id}>
      {s.roll_no} - {s.name} ({s.class_name}-{s.section})
    </option>
  ))}
</select>


        <input
          type="number"
          placeholder="Exam ID"
          value={form.exam_id}
          onChange={(e) =>
            setForm({ ...form, exam_id: e.target.value })
          }
        />

        <input
          type="number"
          placeholder="Marks"
          value={form.marks}
          onChange={(e) =>
            setForm({ ...form, marks: e.target.value })
          }
        />

        <button className="add-btn">Add Marks</button>
      </form>

      <hr />

      {/* LIST */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Subject</th>
            <th>Exam</th>
            <th>Marks</th>
            <th>Max</th>
          </tr>
        </thead>
        <tbody>
          {records.map((r) => (
            <tr key={r.id}>
              <td>{r.student_name}</td>
              <td>{r.subject_name}</td>
              <td>{r.exam_name}</td>
              <td>{r.marks}</td>
              <td>{r.max_marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
