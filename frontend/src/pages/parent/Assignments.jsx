import { useEffect, useState } from "react";
import { getParentAssignments } from "../../api/parent/assignments.api";
import "./styles/parents.css";

export default function ParentAssignments() {
  const [assignments, setAssignments] = useState([]);

  useEffect(() => {
    // TEMP hardcoded parent_id
    getParentAssignments(5).then((res) => {
      setAssignments(res.data.data || []);
    });
  }, []);

  return (
    <div className="parent-assignments">
      <h1>Assignments</h1>

      {assignments.length === 0 ? (
        <p>No assignments available.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Subject</th>
              <th>Title</th>
              <th>Description</th>
              <th>Due Date</th>
            </tr>
          </thead>
          <tbody>
            {assignments.map((a, i) => (
              <tr key={i}>
                <td data-label="Roll No">{a.roll_no}</td>
                <td data-label="Subject">{a.subject_name}</td>
                <td data-label="Title">{a.title}</td>
                <td data-label="Description">{a.description}</td>
                <td data-label="Due Date">
                  {new Date(a.due_date).toLocaleDateString()}
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}