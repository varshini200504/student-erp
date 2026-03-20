const db = require("../../../config/db");

exports.getAttendance = async (studentId) => {
  const [rows] = await db.query(
    `
    SELECT
      s.id AS student_id,
      s.roll_no,
      s.admission_no,
      a.date,
      a.status
    FROM attendance a
    JOIN students s ON a.student_id = s.id
    WHERE a.student_id = ?
    ORDER BY a.date DESC
    `,
    [studentId]
  );

  return rows;
};
