import { useEffect, useState } from "react";
import {
  getFacultyNotices,
  createFacultyNotice,
} from "../../api/faculty/notices.api";
import "./styles/faculty.css"; // new CSS file

export default function FacultyNotices() {
  const [notices, setNotices] = useState([]);
  const [form, setForm] = useState({
    title: "",
    message: "",
  });

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = async () => {
    try {
      const res = await getFacultyNotices();
      setNotices(res.data.data);
    } catch (err) {
      console.error(err);
    }
  };

  const submit = async (e) => {
    e.preventDefault();
    if (!form.title || !form.message) {
      alert("Fill all fields");
      return;
    }

    try {
      await createFacultyNotice(form);
      setForm({ title: "", message: "" });
      loadNotices();
    } catch (err) {
      console.error(err);
    }
  };

  return (
    <div>
      <h1>Notices</h1>

      {/* CREATE NOTICE */}
      <form className="form-col notice-box" onSubmit={submit}>
        <input
          placeholder="Title"
          value={form.title}
          onChange={(e) => setForm({ ...form, title: e.target.value })}
        />

        <textarea
          placeholder="Message"
          rows={4}
          value={form.message}
          onChange={(e) => setForm({ ...form, message: e.target.value })}
        />

        <button className="add-btn">Create Notice</button>
      </form>

      {/* LIST NOTICES */}
      <table className="students-table">
        <thead>
          <tr>
            <th>Title</th>
            <th>Message</th>
            <th>Date</th>
          </tr>
        </thead>
        <tbody>
          {notices.map((n) => (
            <tr key={n.id}>
              <td>{n.title}</td>
              <td>{n.message}</td>
              <td>{new Date(n.created_at).toLocaleDateString()}</td>
            </tr>
          ))}
        </tbody>
      </table>
    </div>
  );
}