import { useEffect, useState } from "react";
import {
  getSubjects,
  createSubject,
  deleteSubject,
} from "../../api/subjects.api";
import "./styles/students.css";

export default function Subjects() {
  const [subjects, setSubjects] = useState([]);

  const [form, setForm] = useState({
    name: "",
    code: "",
  });

  const [deleteForm, setDeleteForm] = useState({
    code: "",
  });

  const loadSubjects = async () => {
    const res = await getSubjects();
    setSubjects(res.data.data);
  };

  useEffect(() => {
    loadSubjects();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.code) {
      alert("Fill all fields");
      return;
    }

    await createSubject(form);
    alert("Subject added");

    setForm({ name: "", code: "" });
    loadSubjects();
  };

  const handleDelete = async (e) => {
    e.preventDefault();

    if (!deleteForm.code) {
      alert("Subject code required");
      return;
    }

    if (!window.confirm("Delete this subject?")) return;

    await deleteSubject(deleteForm);
    alert("Subject deleted");

    setDeleteForm({ code: "" });
    loadSubjects();
  };

  return (
    <div>
      <h1>Subjects</h1>

      {/* ADD SUBJECT */}
      <form onSubmit={handleSubmit} className="form-row">
        <input
          name="name"
          placeholder="Subject Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="code"
          placeholder="Subject Code"
          value={form.code}
          onChange={handleChange}
        />
        <button type="submit" className="add-btn">
          Add Subject
        </button>
      </form>

      {/* DELETE SUBJECT */}
      <div className="delete-section">
        <h3>Delete Subject</h3>
        <form onSubmit={handleDelete} className="form-row">
          <input
            className="delete-input"
            placeholder="Subject Code"
            value={deleteForm.code}
            onChange={(e) =>
              setDeleteForm({ code: e.target.value })
            }
          />
          <button type="submit" className="delete-btn">
            Delete Subject
          </button>
        </form>
      </div>

      {/* TABLE */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Subject Name</th>
            <th>Code</th>
          </tr>
        </thead>
        <tbody>
          {subjects.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.code}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
