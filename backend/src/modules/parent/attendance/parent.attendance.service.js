const db = require("../../../config/db");

exports.getAttendance = async (parentId) => {
  const [rows] = await db.query(
    `
    SELECT 
      s.id AS student_id,
      s.roll_no,
      a.date,
      a.status
    FROM parent_students ps
    JOIN students s ON ps.student_id = s.id
    JOIN attendance a ON a.student_id = s.id
    WHERE ps.parent_id = ?
    ORDER BY a.date DESC
    `,
    [parentId]
  );

  return rows;
};
