import { useEffect, useState } from "react";
import {
  getStudents,
  createStudent,
  deleteStudent,
} from "../../api/students.api";
import "./styles/students.css"; // link to CSS file

export default function Students() {
  const [students, setStudents] = useState([]);

  // ADD STUDENT FORM
  const [form, setForm] = useState({
    name: "",
    email: "",
    admission_no: "",
    roll_no: "",
    class_id: "",
    section: "",
  });

  // DELETE STUDENT FORM
  const [deleteForm, setDeleteForm] = useState({
    admission_no: "",
    section: "",
  });

  const loadStudents = async () => {
    const res = await getStudents();
    setStudents(res.data.data);
  };

  useEffect(() => {
    loadStudents();
  }, []);

  // COMMON CHANGE HANDLER
  const handleChange = (e) => {
    setForm({
      ...form,
      [e.target.name]: e.target.value,
    });
  };

  // ADD STUDENT
  const handleSubmit = async (e) => {
    e.preventDefault();

    if (
      !form.name ||
      !form.email ||
      !form.admission_no ||
      !form.class_id ||
      !form.section
    ) {
      alert("Please fill all required fields");
      return;
    }

    await createStudent(form);
    alert("Student added successfully");

    setForm({
      name: "",
      email: "",
      admission_no: "",
      roll_no: "",
      class_id: "",
      section: "",
    });

    loadStudents();
  };

  // DELETE STUDENT
  const handleDelete = async (e) => {
    e.preventDefault();

    if (!deleteForm.admission_no || !deleteForm.section) {
      alert("Admission number and section required");
      return;
    }

    if (!window.confirm("Are you sure you want to delete this student?")) return;

    await deleteStudent(deleteForm);
    alert("Student deleted successfully");

    setDeleteForm({ admission_no: "", section: "" });
    loadStudents();
  };

  return (
    <div>
      <h1>Students</h1>

      {/* ADD STUDENT FORM */}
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
          name="admission_no"
          placeholder="Admission No"
          value={form.admission_no}
          onChange={handleChange}
        />
        <input
          name="class_id"
          placeholder="Class"
          value={form.class_id}
          onChange={handleChange}
        />
        <input
          name="section"
          placeholder="Section"
          value={form.section}
          onChange={handleChange}
        />
        <button type="submit" className="add-btn">Add Student</button>
      </form>

      {/* DELETE STUDENT FORM */}
      <div className="delete-section">
        <h3>Delete Student</h3>
        <form onSubmit={handleDelete} className="form-row">
          <input
            placeholder="Admission No"
            value={deleteForm.admission_no}
            onChange={(e) =>
              setDeleteForm({ ...deleteForm, admission_no: e.target.value })
            }
          />
          <input
            placeholder="Section"
            value={deleteForm.section}
            onChange={(e) =>
              setDeleteForm({ ...deleteForm, section: e.target.value })
            }
          />
          <button type="submit" className="delete-btn">Delete Student</button>
        </form>
      </div>

      {/* STUDENTS TABLE */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Name</th>
            <th>Email</th>
            <th>Admission No</th>
            <th>Class</th>
            <th>Section</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.id}>
              <td>{s.name}</td>
              <td>{s.email}</td>
              <td>{s.admission_no}</td>
              <td>{s.className}</td>
              <td>{s.section}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}