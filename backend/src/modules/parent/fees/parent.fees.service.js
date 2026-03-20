const db = require("../../../config/db");

exports.getFees = async (parentId) => {
  const [rows] = await db.query(
    `
    SELECT
      s.roll_no,
      sf.total_fee,
      sf.paid_amount,
      (sf.total_fee - sf.paid_amount) AS pending_amount,
      sf.status
    FROM parent_students ps
    JOIN students s ON ps.student_id = s.id
    JOIN student_fees sf ON sf.student_id = s.id
    WHERE ps.parent_id = ?
    `,
    [parentId]
  );

  return rows;
};
