import { useEffect, useState } from "react";
import {
  getTeachers,
  createTeacher,
  deleteTeacher,
} from "../../api/teachers.api";
import "./styles/students.css"; // reuse SAME CSS

export default function Teachers() {
  const [teachers, setTeachers] = useState([]);

  // ADD TEACHER FORM
  const [form, setForm] = useState({
    name: "",
    email: "",
    employee_id: "",
  });

  // DELETE TEACHER FORM
  const [deleteForm, setDeleteForm] = useState({
    employee_id: "",
  });

  const loadTeachers = async () => {
    const res = await getTeachers();
    setTeachers(res.data.data);
  };

  useEffect(() => {
    loadTeachers();
  }, []);

  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ADD TEACHER
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (!form.name || !form.email || !form.employee_id) {
      alert("Please fill all required fields");
      return;
    }

    await createTeacher(form);
    alert("Teacher added successfully");

    setForm({
      name: "",
      email: "",
      employee_id: "",
    });

    loadTeachers();
  };

  // DELETE TEACHER
  const handleDelete = async (e) => {
    e.preventDefault();

    if (!deleteForm.employee_id) {
      alert("Employee ID required");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this teacher?")) return;

    await deleteTeacher(deleteForm);
    alert("Teacher deleted");

    setDeleteForm({ employee_id: "" });
    loadTeachers();
  };

  return (
    <div>
      <h1>Teachers</h1>

      {/* ADD TEACHER */}
      <form onSubmit={handleSubmit} className="form-row">
        <input
          name="name"
          placeholder="Name"
          value={form.name}
          onChange={handleChange}
        />
        <input
          name="email"
          placeholder="Email"
          value={form.email}
          onChange={handleChange}
        />
        <input
          name="employee_id"
          placeholder="Employee ID"
          value={form.employee_id}
          onChange={handleChange}
        />
        <button type="submit" className="add-btn">
          Add Teacher
        </button>
      </form>

      {/* DELETE TEACHER */}
      <div className="delete-section">
        <h3>Delete Teacher</h3>
        <form onSubmit={handleDelete} className="form-row">
          <input
            placeholder="Employee ID"
            value={deleteForm.employee_id}
            onChange={(e) =>
              setDeleteForm({ employee_id: e.target.value })
            }
          />
          <button type="submit" className="delete-btn">
            Delete Teacher
          </button>
        </form>
      </div>

      {/* TEACHERS TABLE */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Employee ID</th>
            <th>Status</th>
          </tr>
        </thead>
        <tbody>
          {teachers.map((t) => (
            <tr key={t.id}>
              <td>{t.name}</td>
              <td>{t.email}</td>
              <td>{t.employee_id}</td>
              <td>{t.status}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}