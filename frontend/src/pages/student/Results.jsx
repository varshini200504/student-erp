import { useEffect, useState } from "react";
import { getStudentResults } from "../../api/student/results.api";
import "./styles/student.css"; // <-- new CSS file

export default function StudentResults() {
  const [results, setResults] = useState([]);
  const [loading, setLoading] = useState(true);
  const studentId = 5; // temp (later from token)

  useEffect(() => {
    loadResults();
  }, []);

  const loadResults = async () => {
    try {
      const res = await getStudentResults(studentId);
      setResults(res.data.data);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="results-container">
      <h1 className="results-title">My Results</h1>

      {loading ? (
        <p className="loading-text">Loading results...</p>
      ) : results.length === 0 ? (
        <p className="loading-text">No results available yet.</p>
      ) : (
        <table className="results-table">
          <thead>
            <tr>
              <th>Exam</th>
              <th>Marks</th>
              <th>Max Marks</th>
              <th>Percentage</th>
            </tr>
          </thead>
          <tbody>
            {results.map((r, i) => (
              <tr key={i}>
                <td>{r.exam_name}</td>
                <td>{r.marks}</td>
                <td>{r.max_marks}</td>
                <td
                  className={
                    r.percentage >= 40 ? "percentage-pass" : "percentage-fail"
                  }
                >
                  {r.percentage}%
                </td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}