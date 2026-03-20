import { useEffect, useState } from "react";
import {
  getParents,
  createParent,
  deleteParent,
} from "../../api/parents.api";
import "./styles/students.css";

export default function Parents() {
  const [parents, setParents] = useState([]);

  const [form, setForm] = useState({
    name: "",
    email: "",
  });

  const [deleteForm, setDeleteForm] = useState({
    email: "",
  });

  const loadParents = async () => {
    const res = await getParents();
    setParents(res.data.data);
  };

  useEffect(() => {
    loadParents();
  }, []);

  const handleChange = (e) => {
    setForm({ ...form, [e.target.name]: e.target.value });
  };

  // ✅ ADD PARENT (FIXED)
  const handleSubmit = async (e) => {
    e.preventDefault();
    console.log("Add Parent clicked", form); // DEBUG (IMPORTANT)

    if (!form.name || !form.email) {
      alert("Fill all fields");
      return;
    }

    try {
      await createParent(form);
      alert("Parent added successfully");
      setForm({ name: "", email: "" });
      loadParents();
    } catch (err) {
      console.error(err);
      alert("Failed to add parent");
    }
  };

  // DELETE PARENT
  const handleDelete = async (e) => {
    e.preventDefault();

    if (!deleteForm.email) {
      alert("Email required");
      return;
    }

    if (!window.confirm("Delete this parent?")) return;

    try {
      await deleteParent(deleteForm);
      alert("Parent deleted");
      setDeleteForm({ email: "" });
      loadParents();
    } catch (err) {
      console.error(err);
      alert("Failed to delete parent");
    }
  };

  return (
    <div>
      <h1>Parents</h1>

      {/* ADD PARENT */}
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
        {/* 🔑 EXPLICIT submit */}
        <button type="submit" className="add-btn">
          Add Parent
        </button>
      </form>

      {/* DELETE PARENT */}
      <div className="delete-section">
        <h3>Delete Parent</h3>
        <form onSubmit={handleDelete} className="form-row">
          <input
            className="delete-input"
            placeholder="Parent Email"
            value={deleteForm.email}
            onChange={(e) =>
              setDeleteForm({ email: e.target.value })
            }
          />
          <button type="submit" className="delete-btn">
            Delete Parent
          </button>
        </form>
      </div>

      {/* TABLE */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
          </tr>
        </thead>
        <tbody>
          {parents.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.email}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
