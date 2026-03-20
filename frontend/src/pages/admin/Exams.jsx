import { useEffect, useState } from "react";
import { getExams, createExam, deleteExam } from "../../api/exams.api";
import { getClasses } from "../../api/classes.api";
import { getSubjects } from "../../api/subjects.api";
import "./styles/students.css";

export default function Exams() {
  const [exams, setExams] = useState([]);
  const [classes, setClasses] = useState([]);
  const [subjects, setSubjects] = useState([]);

  const [form, setForm] = useState({
    name: "",
    class_id: "",
    subject_id: "",
    exam_date: "",
    max_marks: "",
  });

  useEffect(() => {
    getExams().then((res) => setExams(res.data.data));
    getClasses().then((res) => setClasses(res.data.data));
    getSubjects().then((res) => setSubjects(res.data.data));
  }, []);

  const handleChange = (e) =>
    setForm({ ...form, [e.target.name]: e.target.value });

  const addExam = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.class_id ||
      !form.subject_id ||
      !form.exam_date ||
      !form.max_marks
    ) {
      alert("Fill all fields");
      return;
    }

    await createExam(form);
    alert("Exam added");

    setForm({
      name: "",
      class_id: "",
      subject_id: "",
      exam_date: "",
      max_marks: "",
    });

    const res = await getExams();
    setExams(res.data.data);
  };

  const removeExam = async (id) => {
    if (!window.confirm("Delete exam?")) return;
    await deleteExam({ id });
    setExams(exams.filter((e) => e.id !== id));
  };

  return (
    <div>
      <h1>Exams</h1>

      {/* ADD EXAM */}
      <form onSubmit={addExam} className="form-row">
        <input
          name="name"
          placeholder="Exam Name"
          value={form.name}
          onChange={handleChange}
        />

        <select name="class_id" value={form.class_id} onChange={handleChange}>
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}-{c.section}
            </option>
          ))}
        </select>

        <select
          name="subject_id"
          value={form.subject_id}
          onChange={handleChange}
        >
          <option value="">Select Subject</option>
          {subjects.map((s) => (
            <option key={s.id} value={s.id}>
              {s.name}
            </option>
          ))}
        </select>

        <input
          type="date"
          name="exam_date"
          value={form.exam_date}
          onChange={handleChange}
        />

        <input
          type="number"
          name="max_marks"
          placeholder="Max Marks"
          value={form.max_marks}
          onChange={handleChange}
        />

        <button type="submit" className="add-btn">
          Add Exam
        </button>
      </form>

      {/* EXAMS TABLE */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Exam</th>
            <th>Class</th>
            <th>Subject</th>
            <th>Date</th>
            <th>Max Marks</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {exams.map((e) => (
            <tr key={e.id}>
              <td>{e.name}</td>
              <td>{e.class_name}-{e.section}</td>
              <td>{e.subject_name}</td>
              <td>{e.exam_date}</td>
              <td>{e.max_marks}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => removeExam(e.id)}
                >
                  Delete
                </button>
              </td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
