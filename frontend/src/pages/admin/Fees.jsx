import { useEffect, useState } from "react";
import {
  getFeeStructure,
  createFeeStructure,
  getStudentFees,
  deleteStudentFee as deleteStudentFeeAPI,
} from "../../api/fees.api";
import { getClasses } from "../../api/classes.api";
import "./styles/students.css";

export default function Fees() {
  const [classes, setClasses] = useState([]);
  const [students, setStudents] = useState([]);

  const [form, setForm] = useState({
    class_id: "",
    total_fee: "",
  });

  useEffect(() => {
    getClasses().then((res) => setClasses(res.data.data));
    loadData();
  }, []);

  const loadData = async () => {
    const sf = await getStudentFees();
    setStudents(sf.data.data);
  };

  const submitFee = async (e) => {
    e.preventDefault();

    if (!form.class_id || !form.total_fee) {
      alert("Fill all fields");
      return;
    }

    await createFeeStructure(form);
    alert("Fee structure saved");

    setForm({ class_id: "", total_fee: "" });
    loadData();
  };

  const handleDeleteStudentFee = async (studentId) => {
    if (!window.confirm("Delete this student's fee record?")) return;

    await deleteStudentFeeAPI(studentId);
    alert("Fee record deleted");
    loadData();
  };

  return (
    <div>
      <h1>Fees</h1>

      {/* FEE STRUCTURE */}
      <h3>Set Fee Structure</h3>
      <form onSubmit={submitFee} className="form-row">
        <select
          value={form.class_id}
          onChange={(e) =>
            setForm({ ...form, class_id: e.target.value })
          }
        >
          <option value="">Select Class</option>
          {classes.map((c) => (
            <option key={c.id} value={c.id}>
              {c.name}-{c.section}
            </option>
          ))}
        </select>

        <input
          type="number"
          placeholder="Total Fee"
          value={form.total_fee}
          onChange={(e) =>
            setForm({ ...form, total_fee: e.target.value })
          }
        />

        <button className="add-btn">Save</button>
      </form>

      {/* STUDENT FEES */}
      <h3>Student Fees</h3>
      <table className="students-table">
        <thead>
          <tr>
            <th>Student</th>
            <th>Total Fee</th>
            <th>Paid</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {students.map((s) => (
            <tr key={s.student_id}>
              <td>{s.name}</td>
              <td>{s.total_fee}</td>
              <td>{s.paid_amount}</td>
              <td>{s.status}</td>
              <td>
                <button
                  className="delete-btn"
                  onClick={() => handleDeleteStudentFee(s.student_id)}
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
