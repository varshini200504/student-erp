import { useEffect, useState } from "react";
import { getStudentFees } from "../../api/student/fees.api";
import "./styles/student.css"; // <-- CSS file

export default function StudentFees() {
  const [fees, setFees] = useState(null);
  const [loading, setLoading] = useState(true);

  const studentId = 5; // temp (later from token/localStorage)

  useEffect(() => {
    loadFees();
  }, []);

  const loadFees = async () => {
    try {
      const res = await getStudentFees(studentId);
      setFees(res.data.data);
    } catch (err) {
      console.error(err);
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="fees-container">
      <h1 className="fees-title">My Fees</h1>

      {loading ? (
        <p className="loading-text">Loading fees...</p>
      ) : !fees ? (
        <p className="loading-text">No fee data found.</p>
      ) : (
        <table className="fees-table">
          <tbody>
            <tr>
              <th>Total Fee</th>
              <td>₹{fees.total_fee}</td>
            </tr>
            <tr>
              <th>Paid Amount</th>
              <td>₹{fees.paid_amount}</td>
            </tr>
            <tr>
              <th>Due Amount</th>
              <td>₹{fees.due_amount}</td>
            </tr>
            <tr>
              <th>Status</th>
              <td>
                <span
                  className={`status ${
                    fees.status === "PAID"
                      ? "paid"
                      : fees.status === "PARTIAL"
                      ? "partial"
                      : "unpaid"
                  }`}
                >
                  {fees.status}
                </span>
              </td>
            </tr>
          </tbody>
        </table>
      )}
    </div>
  );
}