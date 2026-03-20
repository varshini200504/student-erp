import { useEffect, useState } from "react";
import {
  getFacultyAssignments,
  createFacultyAssignment,
} from "../../api/faculty/assignments.api";
import "./styles/faculty.css"; // new CSS file

export default function FacultyAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [form, setForm] = useState({
    class_id: "",
    subject_id: "",
    title: "",
    description: "",
    due_date: "",
  });

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    const res = await getFacultyAssignments();
    setAssignments(res.data); // ✅ FIXED
  };

  const submit = async () => {
    await createFacultyAssignment({
      ...form,
      teacher_id: 1, // TEMP FIX
    });

    setForm({
      class_id: "",
      subject_id: "",
      title: "",
      description: "",
      due_date: "",
    });

    loadAssignments();
  };

  return (
    <div>
      <h1>Assignments</h1>
      <p>Total: {assignments.length}</p>

      {/* FORM */}
      <form className="form-col" onSubmit={(e) => { e.preventDefault(); submit(); }}>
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
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          placeholder="Description"
          value={form.description}
          onChange={(e) => setForm({ ...form, description: e.target.value })}
        />
        <input
          type="date"
          value={form.due_date}
          onChange={(e) => setForm({ ...form, due_date: e.target.value })}
        />
        <button className="add-btn">Create Assignment</button>
      </form>

      <hr />

      {/* TABLE */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Class ID</th>
            <th>Subject ID</th>
            <th>Due Date</th>
          </tr>
        </thead>
        <tbody>
          {assignments.map((a) => (
            <tr key={a.id}>
              <td>{a.title}</td>
              <td>{a.class_id}</td>
              <td>{a.subject_id}</td>
              <td>{a.due_date}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}