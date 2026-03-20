import { useEffect, useState } from "react";
import {
  getClasses,
  createClass,
  deleteClass,
} from "../../api/classes.api";
import "./styles/students.css";

export default function Classes() {
  const [classes, setClasses] = useState([]);

  const [form, setForm] = useState({
    name: "",
    section: "",
  });

  const [deleteForm, setDeleteForm] = useState({
    name: "",
    section: "",
  });

  const loadClasses = async () => {
    const res = await getClasses();
    setClasses(res.data.data);
  };

  useEffect(() => {
    loadClasses();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.section) {
      alert("Fill all fields");
      return;
    }

    await createClass(form);
    alert("Class added");

    setForm({ name: "", section: "" });
    loadClasses();
  };

  const handleDelete = async (e) => {
    e.preventDefault();

    if (!deleteForm.name || !deleteForm.section) {
      alert("Class name and section required");
      return;
    }

    if (!window.confirm("Delete this class?")) return;

    await deleteClass(deleteForm);
    alert("Class deleted");

    setDeleteForm({ name: "", section: "" });
    loadClasses();
  };

  return (
    <div>
      <h1>Classes</h1>

      {/* ADD CLASS */}
      <form onSubmit={handleSubmit} className="form-row">
        <input
          name="name"
          placeholder="Class (eg: 10)"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="section"
          placeholder="Section (eg: A)"
          value={form.section}
          onChange={handleChange}
        />
        <button type="submit" className="add-btn">
          Add Class
        </button>
      </form>

      {/* DELETE CLASS */}
      <div className="delete-section">
        <h3>Delete Class</h3>
        <form onSubmit={handleDelete} className="form-row">
          <input
            className="delete-input"
            placeholder="Class"
            value={deleteForm.name}
            onChange={(e) =>
              setDeleteForm({ ...deleteForm, name: e.target.value })
            }
          />
          <input
            className="delete-input"
            placeholder="Section"
            value={deleteForm.section}
            onChange={(e) =>
              setDeleteForm({ ...deleteForm, section: e.target.value })
            }
          />
          <button type="submit" className="delete-btn">
            Delete Class
          </button>
        </form>
      </div>

      {/* TABLE */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Class</th>
            <th>Section</th>
          </tr>
        </thead>
        <tbody>
          {classes.map((c) => (
            <tr key={c.id}>
              <td>{c.name}</td>
              <td>{c.section}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
