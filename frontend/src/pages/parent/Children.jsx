import { useEffect, useState } from "react";
import { getParentChildren } from "../../api/parent/children.api";
import "./styles/parents.css"; // Import the CSS file

export default function ParentChildren() {
  const [children, setChildren] = useState([]);

  useEffect(() => {
    // TEMP parent_id
    getParentChildren(5).then((res) => {
      setChildren(res.data.data || []);
    });
  }, []);

  return (
    <div className="parent-children">
      <h1>My Children</h1>

      {children.length === 0 ? (
        <p>No children linked.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Admission No</th>
              <th>Roll No</th>
              <th>Class</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {children.map((c) => (
              <tr key={c.id}>
                <td>{c.admission_no}</td>
                <td>{c.roll_no}</td>
                <td>
                  {c.class_name} - {c.section}
                </td>
                <td>{c.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}