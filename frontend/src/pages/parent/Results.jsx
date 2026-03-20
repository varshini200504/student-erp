import { useEffect, useState } from "react";
import { getParentResults } from "../../api/parent/results.api";
import "./styles/parents.css";

export default function ParentResults() {
  const [results, setResults] = useState([]);

  useEffect(() => {
    // TEMP hardcoded parent_id
    getParentResults(5).then((res) => {
      setResults(res.data.data || []);
    });
  }, []);

  return (
    <div className="parent-results">
      <h1>Results</h1>

      {results.length === 0 ? (
        <p>No results found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Exam</th>
              <th>Date</th>
              <th>Marks</th>
              <th>Max Marks</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td data-label="Roll No">{r.roll_no}</td>
                <td data-label="Exam">{r.exam_name}</td>
                <td data-label="Date">
                  {new Date(r.exam_date).toLocaleDateString()}
                </td>
                <td data-label="Marks">{r.marks}</td>
                <td data-label="Max Marks">{r.max_marks}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}