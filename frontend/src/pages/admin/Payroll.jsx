import { useEffect, useState } from "react";
import {
  getSalaryStructures,
  saveSalaryStructure,
  generatePayroll,
  getPayroll,
  paySalary,
} from "../../api/payroll.api";
import { getTeachers } from "../../api/teachers.api";
import { deletePayroll } from "../../api/payroll.api";
import "./styles/students.css";

export default function Payroll() {
  const [teachers, setTeachers] = useState([]);
  const [structures, setStructures] = useState([]);
  const [payroll, setPayroll] = useState([]);
  const [month, setMonth] = useState("");

  const [form, setForm] = useState({
    teacher_id: "",
    basic_salary: "",
    allowances: "",
    deductions: "",
  });

  useEffect(() => {
    loadAll();
  }, []);

  const loadAll = async () => {
    setTeachers((await getTeachers()).data.data);
    setStructures((await getSalaryStructures()).data.data);
    setPayroll((await getPayroll()).data.data);
  };

  const saveStructure = async (e) => {
    e.preventDefault();
    await saveSalaryStructure(form);
    alert("Salary saved");
    setForm({ teacher_id: "", basic_salary: "", allowances: "", deductions: "" });
    loadAll();
  };

  const getStatusBadge = (status) => {
  return (
    <span
      style={{
        padding: "4px 10px",
        borderRadius: "12px",
        fontSize: "12px",
        fontWeight: "600",
        color: status === "PAID" ? "#155724" : "#856404",
        background: status === "PAID" ? "#d4edda" : "#fff3cd",
      }}
    >
      {status}
    </span>
  );
};


  return (
    <div>
      <h1>Payroll</h1>

      {/* SALARY STRUCTURE */}
      <h3>Salary Structure</h3>
      <form onSubmit={saveStructure} className="form-row">
        <select
          value={form.teacher_id}
          onChange={(e) =>
            setForm({ ...form, teacher_id: e.target.value })
          }
        >
          <option value="">Select Teacher</option>
          {teachers.map((t) => (
            <option key={t.id} value={t.id}>
              {t.name}
            </option>
          ))}
        </select>

        <input placeholder="Basic" value={form.basic_salary}
          onChange={(e)=>setForm({...form,basic_salary:e.target.value})}/>
        <input placeholder="Allowances" value={form.allowances}
          onChange={(e)=>setForm({...form,allowances:e.target.value})}/>
        <input placeholder="Deductions" value={form.deductions}
          onChange={(e)=>setForm({...form,deductions:e.target.value})}/>

        <button className="add-btn">Save</button>
      </form>

      {/* GENERATE */}
      <h3>Generate Payroll</h3>
      <input type="month" value={month}
        onChange={(e)=>setMonth(e.target.value)}/>
      <button className="add-btn" onClick={() => generatePayroll(month)}>
        Generate
      </button>

      {/* PAYROLL TABLE */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Teacher</th>
            <th>Month</th>
            <th>Net Salary</th>
            <th>Status</th>
            <th>Action</th>
          </tr>
        </thead>
        <tbody>
          {payroll.map((p) => (
            <tr key={p.id}>
              <td>{p.name}</td>
              <td>{p.month}</td>
              <td>{p.net_salary}</td>
              <td>{getStatusBadge(p.status)}</td>
              <td>
              {p.status === "PENDING" ? (
                <>
                  <button
                    className="add-btn"
                    onClick={async () => {
                      await paySalary({ id: p.id });
                      loadAll();
                    }}
                  >
                    Pay
                  </button>

                  <button
                    className="delete-btn"
                    onClick={async () => {
                      if (!window.confirm("Delete this payroll entry?")) return;
                      await deletePayroll(p.id);
                      loadAll();
                    }}
                    style={{ marginLeft: "8px" }}
                  >
                    Delete
                  </button>
                </>
              ) : (
                <span style={{ fontSize: "12px", color: "#666" }}>
                  Paid ✔ {p.paid_on ? `(${p.paid_on})` : ""}
                </span>
              )}
            </td>


            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}
