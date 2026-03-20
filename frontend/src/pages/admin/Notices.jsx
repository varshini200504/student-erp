import { useEffect, useState } from "react";
import {
  getNotices,
  createNotice,
  deleteNotice,
} from "../../api/notices.api";
import "./styles/students.css";

export default function Notices() {
  const [notices, setNotices] = useState([]);
  const [form, setForm] = useState({ title: "", message: "" });

  const load = async () => {
    const res = await getNotices();
    setNotices(res.data.data);
  };

  useEffect(() => {
    load();
  }, []);

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.message) return alert("Fill all fields");

    await createNotice(form);
    setForm({ title: "", message: "" });
    load();
  };

  const remove = async (id) => {
    if (!window.confirm("Delete this notice?")) return;
    await deleteNotice(id);
    load();
  };

  return (
    <div>
      <h1>Notices</h1>

      {/* ADD NOTICE */}
      <form onSubmit={submit} className="form-col">
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />
        <textarea
          placeholder="Message"
          rows="4"
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />
        <button className="add-btn">Add Notice</button>
      </form>

      {/* LIST */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Message</th>
            <th>Date</th>
            <th></th>
          </tr>
        </thead>
        <tbody>
          {notices.map((n) => (
            <tr key={n.id}>
              <td>{n.title}</td>
              <td>{n.message}</td>
              <td>{new Date(n.created_at).toLocaleDateString()}</td>
              <td>
                <button className="delete-btn" onClick={() => remove(n.id)}>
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
