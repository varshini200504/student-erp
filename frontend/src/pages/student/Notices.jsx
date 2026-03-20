import { useEffect, useState } from "react";
import { getStudentNotices } from "../../api/student/notices.api";

export default function StudentNotices() {
  const [notices, setNotices] = useState([]);
  const [loading, setLoading] = useState(true);

  const studentId = 5; // temp

  useEffect(() => {
    loadNotices();
  }, []);

  const loadNotices = async () => {
    try {
      const res = await getStudentNotices(studentId);
      setNotices(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  if (loading) return <p>Loading notices...</p>;

  return (
    <div>
      <h1>Notices</h1>

      {notices.length === 0 ? (
        <p>No notices available.</p>
      ) : (
        notices.map((n) => (
          <div
            key={n.id}
            style={{
              background: "#f8fafc",
              padding: "15px",
              marginBottom: "15px",
              borderRadius: "8px",
              border: "1px solid #e5e7eb",
            }}
          >
            <h3>{n.title}</h3>
            <p>{n.description}</p>
            <small>
              {new Date(n.created_at).toLocaleDateString()}
            </small>
          </div>
        ))
      )}
    </div>
  );
}
