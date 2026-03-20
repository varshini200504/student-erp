import { useEffect, useState } from "react";
import { getParentFees } from "../../api/parent/fees.api";
import "./styles/parents.css";

export default function ParentFees() {
  const [fees, setFees] = useState([]);

  useEffect(() => {
    // TEMP hardcoded parent_id
    getParentFees(5).then((res) => {
      setFees(res.data.data || []);
    });
  }, []);

  return (
    <div className="parent-fees">
      <h1>Fees</h1>

      {fees.length === 0 ? (
        <p>No fee records found.</p>
      ) : (
        <table>
          <thead>
            <tr>
              <th>Roll No</th>
              <th>Total Fee</th>
              <th>Paid</th>
              <th>Pending</th>
              <th>Status</th>
            </tr>
          </thead>
          <tbody>
            {fees.map((f, i) => (
              <tr key={i}>
                <td data-label="Roll No">{f.roll_no}</td>
                <td data-label="Total Fee">₹{f.total_fee}</td>
                <td data-label="Paid">₹{f.paid_amount}</td>
                <td data-label="Pending">₹{f.pending_amount}</td>
                <td data-label="Status">{f.status}</td>
              </tr>
            ))}
          </tbody>
        </table>
      )}
    </div>
  );
}