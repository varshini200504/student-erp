const db = require("../../../config/db");

exports.getStudentFees = async (studentId) => {
  const [rows] = await db.query(
    `
    SELECT 
      total_fee,
      paid_amount,
      (total_fee - paid_amount) AS due_amount,
      status
    FROM student_fees
    WHERE student_id = ?
    `,
    [studentId]
  );

  return rows[0] || null;
};
