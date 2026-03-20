import { useEffect, useState } from "react";
import { getStudentAssignments } from "../../api/student/assignments.api";
import "./styles/student.css"; // <-- new CSS file

export default function StudentAssignments() {
  const [assignments, setAssignments] = useState([]);
  const [loading, setLoading] = useState(true);
  const studentId = localStorage.getItem("student_id") || 5; // temp

  useEffect(() => {
    loadAssignments();
  }, []);

  const loadAssignments = async () => {
    try {
      const res = await getStudentAssignments(studentId);
      setAssignments(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="assignments-container">
      <h1 className="assignments-title">My Assignments</h1>

      {loading ? (
        <p className="loading-text">Loading assignments...</p>
      ) : assignments.length === 0 ? (
        <p className="loading-text">No assignments found.</p>
      ) : (
        <table className="assignments-table">
          <thead>
            <tr>
              <th>Title</th>
              <th>Subject</th>
              <th>Description</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a) => (
              <tr key={a.id}>
                <td>{a.title}</td>
                <td>{a.subject_name}</td>
                <td>{a.description || "-"}</td>
                <td>{a.due_date}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}