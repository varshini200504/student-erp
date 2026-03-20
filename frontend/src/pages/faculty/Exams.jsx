import { useEffect, useState } from "react";
import {
  getFacultyExams,
  createFacultyExam,
} from "../../api/faculty/exams.api";
import "./styles/faculty.css"; // new CSS file

export default function FacultyExams() {
  const [exams, setExams] = useState([]);
  const [form, setForm] = useState({
    name: "",
    class_id: "",
    subject_id: "",
    exam_date: "",
    max_marks: "",
  });

  useEffect(() => {
    loadExams();
  }, []);

  const loadExams = async () => {
    const res = await getFacultyExams();
    setExams(res.data.data);
  };

  const submit = async (e) => {
    e.preventDefault();
    await createFacultyExam(form);
    setForm({
      name: "",
      class_id: "",
      subject_id: "",
      exam_date: "",
      max_marks: "",
    });
    loadExams();
  };

  return (
    <div>
      <h1>Exams</h1>

      {/* CREATE */}
      <form className="form-col" onSubmit={submit}>
        <input
          placeholder="Exam Name"
          value={form.name}
          onChange={(e) => setForm({ ...form, name: e.target.value })}
        />

        <input
          placeholder="Class ID"
          value={form.class_id}
          onChange={(e) => setForm({ ...form, class_id: e.target.value })}
        />

        <input
          placeholder="Subject ID"
          value={form.subject_id}
          onChange={(e) => setForm({ ...form, subject_id: e.target.value })}
        />

        <input
          type="date"
          value={form.exam_date}
          onChange={(e) => setForm({ ...form, exam_date: e.target.value })}
        />

        <input
          placeholder="Max Marks"
          value={form.max_marks}
          onChange={(e) => setForm({ ...form, max_marks: e.target.value })}
        />

        <button className="add-btn">Create Exam</button>
      </form>

      <hr />

      {/* LIST */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Class</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Max Marks</th>
          </tr>
        </thead>
        <tbody>
          {exams.map((e) => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.class_id}</td>
              <td>{e.subject_id}</td>
              <td>{new Date(e.exam_date).toLocaleDateString()}</td>
              <td>{e.max_marks}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}